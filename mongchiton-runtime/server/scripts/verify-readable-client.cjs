// Verifies client-readable/ against the mirrored, obfuscated client. See docs/CLIENT-CHUNKS.md.
//
//   node server/scripts/verify-readable-client.cjs [--only <rel> ...] [--json <report.json>]
//   npm run client:verify
//
// Written separately from deobfuscate-client.cjs on purpose, so a bug in the generator cannot hide on
// both sides of the comparison:
//   - Strings are decoded by this file's own base64 reader (swap case, base64, strict UTF-8), straight
//     from the table array literal. Nothing is run in node:vm, and the decoder is checked to be the
//     plain base64 variant (the alphabet, decodeURIComponent, second argument unused) before it is
//     trusted.
//   - The expected tree is the original AST with every decoder call replaced by its decoded literal
//     and the decoder + table removed. It must equal the readable file's AST after normalising only
//     what the generator may change in writing (`o["x"]` vs `o.x`, quoted vs bare keys, number and
//     string spelling, positions).
//   - Imports, exports, dynamic imports and import.meta uses must be identical; no decoder, table or
//     decoder alphabet may remain; both trees must hold the same .js files; manifest.json hashes
//     must match the files on disk (catches a re-mirrored chunk or a hand edit).
const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto');

const RUNTIME = path.resolve(__dirname, '../..');
const { BUILD, BASE_BUILD } = require('../src/client-build.cjs'); // CLIENT_BUILD=<id> checks another mirrored build
const SRC = path.join(RUNTIME, 'client/cdn-mct.tepaylink.vn/h5/v', BUILD, 'src');
const OUT = path.join(RUNTIME, 'client-readable/v', BUILD, 'src');
const MANIFEST = path.join(RUNTIME, 'client-readable', BUILD === BASE_BUILD ? '' : 'v/' + BUILD, 'manifest.json');
const ALPHABET = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=';
const IDENT = /^[A-Za-z_$][\w$]*$/;
const utf8 = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true });

const parse = (src) => require('acorn').parse(src, { ecmaVersion: 'latest', sourceType: 'module' });
const children = (n) => Object.keys(n).flatMap((k) => (Array.isArray(n[k]) ? n[k] : [n[k]])).filter((c) => c && typeof c === 'object' && typeof c.type === 'string');

// The table entry -> text, independently of the client's own decoder: the obfuscator's base64 uses a
// lowercase-first alphabet, which is standard base64 with the letter case swapped.
function decodeEntry(entry) {
  if (!/^[A-Za-z0-9+/]*=*$/.test(entry)) throw Error('not a base64 table entry: ' + JSON.stringify(entry).slice(0, 40));
  const b64 = entry.replace(/[A-Za-z]/g, (c) => (c === c.toLowerCase() ? c.toUpperCase() : c.toLowerCase()));
  return utf8.decode(Buffer.from(b64, 'base64'));
}

function contains(node, pred) {
  if (pred(node)) return true;
  return children(node).some((c) => contains(c, pred));
}

// { name: { table: [strings], offset, provider, decl, provDecl } } for each string decoder of a module.
function decodersOf(ast) {
  const tables = new Map();
  for (const st of ast.body) {
    if (st.type !== 'FunctionDeclaration' || st.params.length) continue;
    const first = st.body.body[0];
    const arr = first?.type === 'VariableDeclaration' && first.declarations.length === 1 ? first.declarations[0].init : null;
    if (arr?.type === 'ArrayExpression' && arr.elements.length && arr.elements.every((e) => e?.type === 'Literal' && typeof e.value === 'string')) tables.set(st.id.name, { decl: st, table: arr.elements.map((e) => e.value) });
  }
  const out = {};
  for (const st of ast.body) {
    if (st.type !== 'FunctionDeclaration' || st.params.length !== 2 || st.params.some((p) => p.type !== 'Identifier')) continue;
    const [idx, key] = st.params.map((p) => p.name);
    const e = st.body.body[0]?.expression;
    if (!(e?.type === 'AssignmentExpression' && e.left.name === idx && e.right.type === 'BinaryExpression' && e.right.operator === '-' && e.right.left.name === idx && typeof e.right.right.value === 'number')) continue;
    let provider = null;
    contains(st.body, (n) => { if (n.type === 'CallExpression' && n.callee.type === 'Identifier' && !n.arguments.length && tables.has(n.callee.name)) provider = n.callee.name; return false; });
    if (!provider) continue;
    // Only the plain base64 variant is understood here; anything else must fail loudly.
    const plain = contains(st.body, (n) => n.type === 'Literal' && n.value === ALPHABET) &&
      contains(st.body, (n) => n.type === 'Identifier' && n.name === 'decodeURIComponent') &&
      !contains(st.body, (n) => n.type === 'Identifier' && n.name === key);
    if (!plain) throw Error(`decoder ${st.id.name} is not the plain base64 variant`);
    out[st.id.name] = { offset: e.right.right.value, provider, decl: st, provDecl: tables.get(provider).decl, table: tables.get(provider).table };
  }
  return out;
}

// --- scope: a stack of frames, each the set of names a construct declares --------------------------
function namesOfPattern(p, into) {
  if (!p) return;
  switch (p.type) {
    case 'Identifier': into.add(p.name); break;
    case 'AssignmentPattern': namesOfPattern(p.left, into); break;
    case 'RestElement': namesOfPattern(p.argument, into); break;
    case 'ArrayPattern': p.elements.forEach((x) => namesOfPattern(x, into)); break;
    case 'ObjectPattern': p.properties.forEach((x) => namesOfPattern(x.type === 'Property' ? x.value : x.argument, into)); break;
  }
}
function lexical(list, into) {
  for (let s of list) {
    if (s?.type === 'ExportNamedDeclaration') s = s.declaration;
    if (!s) continue;
    if (s.type === 'VariableDeclaration' && s.kind !== 'var') s.declarations.forEach((d) => namesOfPattern(d.id, into));
    else if ((s.type === 'FunctionDeclaration' || s.type === 'ClassDeclaration') && s.id) into.add(s.id.name);
  }
}
function hoistedVars(n, into) {
  if (n.type === 'VariableDeclaration' && n.kind === 'var') n.declarations.forEach((d) => namesOfPattern(d.id, into));
  for (const c of children(n)) if (!/Function/.test(c.type)) hoistedVars(c, into);
}
function frameOf(n) {
  const f = new Set();
  if (n.type === 'FunctionDeclaration' || n.type === 'FunctionExpression' || n.type === 'ArrowFunctionExpression') {
    n.params.forEach((p) => namesOfPattern(p, f));
    if (n.type === 'FunctionExpression' && n.id) f.add(n.id.name);
    if (n.body.type === 'BlockStatement') { hoistedVars(n.body, f); lexical(n.body.body, f); }
  } else if (n.type === 'BlockStatement' || n.type === 'StaticBlock') lexical(n.body, f);
  else if (n.type === 'SwitchStatement') n.cases.forEach((c) => lexical(c.consequent, f));
  else if (n.type === 'ForStatement' && n.init?.type === 'VariableDeclaration' && n.init.kind !== 'var') lexical([n.init], f);
  else if ((n.type === 'ForInStatement' || n.type === 'ForOfStatement') && n.left.type === 'VariableDeclaration' && n.left.kind !== 'var') lexical([n.left], f);
  else if (n.type === 'CatchClause') namesOfPattern(n.param, f);
  else if (n.type === 'ClassExpression' && n.id) f.add(n.id.name);
  return f.size ? f : null;
}
// Visits every node with `bound(name)` telling whether the name is bound below module level there.
function visitScoped(root, fn) {
  const stack = [];
  const bound = (name) => stack.some((f) => f.has(name));
  (function go(n, parent) {
    fn(n, parent, bound);
    const f = n.type === 'Program' ? null : frameOf(n);
    if (f) stack.push(f);
    for (const c of children(n)) go(c, n);
    if (f) stack.pop();
  })(root, null);
}
function isRef(n, parent) {
  if (!parent) return true;
  if (parent.type === 'MemberExpression') return parent.computed || parent.property !== n;
  if (parent.type === 'Property' || parent.type === 'MethodDefinition' || parent.type === 'PropertyDefinition') return parent.computed || parent.key !== n;
  if (parent.type === 'LabeledStatement' || parent.type === 'BreakStatement' || parent.type === 'ContinueStatement') return false;
  if (parent.type === 'ImportSpecifier') return parent.local === n;
  if (parent.type === 'ExportSpecifier') return parent.local === n;
  return true;
}

// The original module as the readable one must look: decoder calls -> literals, decoder + table gone.
function expectedTree(src, errors) {
  const ast = parse(src);
  const decs = decodersOf(ast);
  const names = Object.keys(decs);
  const own = new Set(names.flatMap((nm) => [decs[nm].decl, decs[nm].provDecl]));
  let strings = 0;
  const refs = new Map(names.flatMap((nm) => [[nm, 0], [decs[nm].provider, 0]]));
  const replace = [];
  // The decoder and table declarations themselves are not visited: what they reference is their own.
  const visit = (n, parent, bound) => {
    if (n.type === 'CallExpression' && n.callee.type === 'Identifier' && decs[n.callee.name] && !bound(n.callee.name)) {
      const d = decs[n.callee.name];
      const a = n.arguments;
      if (a.length === 1 && a[0].type === 'Literal' && typeof a[0].value === 'number') {
        const entry = d.table[a[0].value - d.offset];
        if (entry === undefined) errors.push(`${n.callee.name}(${a[0].value}) is outside its table`);
        else replace.push([n, decodeEntry(entry)]);
        n._replaced = true;
      } else errors.push(`decoder ${n.callee.name} used with a non-literal at ${n.start}`);
    }
    if (n.type === 'Identifier' && refs.has(n.name) && !bound(n.name) && isRef(n, parent) && !(parent?.type === 'CallExpression' && parent.callee === n && parent._replaced)) refs.set(n.name, refs.get(n.name) + 1);
  };
  for (const st of ast.body) if (!own.has(st)) visitScoped(st, visit);
  for (const [n, text] of replace) {
    for (const k of Object.keys(n)) delete n[k];
    Object.assign(n, { type: 'Literal', value: text });
    strings++;
  }
  for (const nm of names) {
    for (const [ref, decl] of [[nm, decs[nm].decl], [decs[nm].provider, decs[nm].provDecl]]) {
      if (refs.get(ref) > 0) errors.push(`${ref} is still referenced ${refs.get(ref)} time(s) after inlining`);
      else ast.body = ast.body.filter((x) => x !== decl);
    }
  }
  return { ast, decoders: names, strings };
}

// Only what the generator is allowed to change in writing is normalised away.
function norm(n) {
  if (Array.isArray(n)) return n.map(norm);
  if (!n || typeof n !== 'object') return n;
  if (n.type === 'MemberExpression' && n.computed && n.property.type === 'Literal' && typeof n.property.value === 'string' && IDENT.test(n.property.value)) n = { ...n, computed: false, property: { type: 'Identifier', name: n.property.value } };
  if ((n.type === 'Property' || n.type === 'MethodDefinition' || n.type === 'PropertyDefinition') && !n.computed && (n.key.type === 'Literal' || n.key.type === 'Identifier')) n = { ...n, key: { type: 'Key', name: String(n.key.type === 'Identifier' ? n.key.name : n.key.value) } };
  const o = {};
  for (const k of Object.keys(n)) {
    if (k === 'start' || k === 'end' || k === 'raw' || k === 'loc' || k === 'range' || k === '_replaced') continue;
    if (k === 'value' && n.type === 'Literal') o.value = n.regex ? `re:/${n.regex.pattern}/${n.regex.flags}` : typeof n.value === 'bigint' ? 'big:' + n.value : n.value;
    else o[k] = norm(n[k]);
  }
  return o;
}
function firstDiff(a, b, at = '') {
  if (a === b || (Number.isNaN(a) && Number.isNaN(b))) return null;
  if (typeof a !== typeof b || !a || !b || typeof a !== 'object') return `${at}: ${String(JSON.stringify(a)).slice(0, 100)} != ${String(JSON.stringify(b)).slice(0, 100)}`;
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const d = firstDiff(a[k], b[k], at + '.' + k);
    if (d) return d;
  }
  return null;
}
function moduleSignature(ast) {
  const sig = { imports: [], exports: [], dynamic: [], meta: 0 };
  for (const s of ast.body) {
    if (s.type === 'ImportDeclaration') sig.imports.push(s.source.value + ' {' + s.specifiers.map((x) => (x.imported ? x.imported.name ?? x.imported.value : x.type) + ':' + x.local.name).join(',') + '}');
    if (s.type.startsWith('Export')) sig.exports.push((s.source?.value ?? '') + ' {' + (s.specifiers || []).map((x) => (x.local?.name ?? x.local?.value) + '>' + (x.exported?.name ?? x.exported?.value)).join(',') + '} ' + (s.declaration?.type ?? ''));
  }
  contains(ast, (n) => {
    if (n.type === 'ImportExpression') sig.dynamic.push(n.source.type === 'Literal' ? n.source.value : '<expr>');
    if (n.type === 'MetaProperty' && n.meta.name === 'import') sig.meta++;
    return false;
  });
  return JSON.stringify(sig);
}

// Compares one original file with its readable copy. Returns { errors, strings, decoders }.
function verifyFile(origSrc, readableSrc) {
  const errors = [];
  let expected;
  try { expected = expectedTree(origSrc, errors); } catch (e) { return { errors: ['original: ' + e.message], strings: 0, decoders: [] }; }
  let got;
  try { got = parse(readableSrc); } catch (e) { return { errors: ['readable does not parse: ' + e.message], strings: expected.strings, decoders: expected.decoders }; }
  if (moduleSignature(parse(origSrc)) !== moduleSignature(got)) errors.push('imports/exports differ');
  if (contains(got, (n) => n.type === 'Literal' && n.value === ALPHABET)) errors.push('a decoder alphabet is left');
  for (const st of got.body) if (st.type === 'FunctionDeclaration' && expected.decoders.includes(st.id.name)) errors.push('decoder ' + st.id.name + ' is left');
  const d = firstDiff(norm(expected.ast), norm(got));
  if (d) errors.push('AST differs at ' + d);
  return { errors, strings: expected.strings, decoders: expected.decoders };
}

function listJs(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  (function rd(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const f = path.join(d, e.name);
      if (e.isDirectory()) rd(f);
      else if (e.name.endsWith('.js')) out.push(path.relative(dir, f).split(path.sep).join('/'));
    }
  })(dir);
  return out.sort();
}
const sha1 = (s) => crypto.createHash('sha1').update(s).digest('hex');

// Cheap whole-tree checks: same file set, manifest hashes match both trees.
function checkManifest({ src = SRC, out = OUT, manifest = MANIFEST } = {}) {
  const errors = [];
  const a = listJs(src), b = listJs(out);
  const onlyA = a.filter((f) => !b.includes(f)), onlyB = b.filter((f) => !a.includes(f));
  if (onlyA.length) errors.push('missing from client-readable (run npm run client:readable): ' + onlyA.join(', '));
  if (onlyB.length) errors.push('not in the mirror (run npm run client:readable): ' + onlyB.join(', '));
  const m = fs.existsSync(manifest) ? JSON.parse(fs.readFileSync(manifest, 'utf8')) : { files: {} };
  for (const f of a) {
    const e = m.files[f];
    if (!e) { errors.push(f + ': not in manifest.json (run npm run client:readable)'); continue; }
    if (sha1(fs.readFileSync(path.join(src, f), 'utf8')) !== e.src) errors.push(f + ': the mirror changed since generation (run npm run client:readable)');
    if (b.includes(f) && sha1(fs.readFileSync(path.join(out, f), 'utf8')) !== e.out) errors.push(f + ': edited by hand (regenerate with npm run client:readable)');
  }
  return { files: a.length, errors };
}

function verifyTree({ src = SRC, out = OUT, manifest = MANIFEST, only } = {}) {
  const report = { files: 0, ok: 0, strings: 0, decoders: 0, failures: [], tree: checkManifest({ src, out, manifest }).errors };
  for (const rel of only || listJs(src)) {
    report.files++;
    const dst = path.join(out, rel);
    if (!fs.existsSync(dst)) { report.failures.push(rel + ': missing'); continue; }
    const r = verifyFile(fs.readFileSync(path.join(src, rel), 'utf8'), fs.readFileSync(dst, 'utf8'));
    report.strings += r.strings;
    report.decoders += r.decoders.length;
    if (r.errors.length) report.failures.push(rel + ': ' + r.errors.join('; '));
    else report.ok++;
  }
  return report;
}

module.exports = { decodeEntry, decodersOf, expectedTree, verifyFile, verifyTree, checkManifest, listJs, SRC, OUT, MANIFEST };

if (require.main === module) {
  const args = process.argv.slice(2);
  const only = [];
  let json = null;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--only') only.push(args[++i]);
    else if (args[i] === '--json') json = args[++i];
  }
  const report = verifyTree({ only: only.length ? only : undefined });
  if (json) fs.writeFileSync(json, JSON.stringify(report, null, 1));
  console.log(JSON.stringify({ ...report, failures: report.failures.slice(0, 30) }, null, 1));
  process.exit(report.failures.length || report.tree.length ? 1 : 0);
}
