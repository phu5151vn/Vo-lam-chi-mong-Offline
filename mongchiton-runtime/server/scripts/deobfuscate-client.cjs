// Generates the readable client: client-readable/v/<build>/src/** from the mirrored, string-obfuscated
// client/cdn-mct.tepaylink.vn/h5/v/<build>/src/**. See docs/CLIENT-CHUNKS.md.
//
//   node server/scripts/deobfuscate-client.cjs            # (re)write the tree + manifest
//   node server/scripts/deobfuscate-client.cjs --check    # regenerate in memory, exit 1 on any byte drift
//   npm run client:readable / npm run client:readable:check
//
// The transformation only changes how the code is written, never what it does:
//   1. Every call `d(0x424)` to a chunk's string-table decoder is replaced by the string it returns. The
//      decoder and its table provider are lifted out and run in node:vm exactly as the client runs them.
//      A call is replaced only when the name resolves to the top-level decoder (not a local binding of
//      the same name); a decoder used any other way (stored, passed, called with a non-literal) aborts.
//   2. The decoder and the provider are removed once nothing references them.
//   3. `obj["name"]` becomes `obj.name` when the key is identifier-shaped (not on numeric literals).
//   4. Hex number literals become decimal (`0x16d` -> `365`; same value).
//   5. Prettier formats the result (printWidth 100, LF). No renaming, no other rewrite.
// server/scripts/verify-readable-client.cjs checks the output independently: its own string decoder
// (no vm), AST equality with the original, the same imports/exports, and no decoder left behind.
//
// Output is deterministic (sorted walk, pinned acorn + prettier versions in package.json); the manifest
// records the sha1 of every source and output file so tests can tell a stale tree from a hand edit.
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm'), crypto = require('node:crypto');

const { BUILD, BASE_BUILD } = require('../src/client-build.cjs'); // CLIENT_BUILD=<id> writes another mirrored build
const RUNTIME = path.resolve(__dirname, '../..');
const SRC = path.join(RUNTIME, 'client/cdn-mct.tepaylink.vn/h5/v', BUILD, 'src');
const READABLE_ROOT = path.join(RUNTIME, 'client-readable');
const OUT = path.join(READABLE_ROOT, 'v', BUILD, 'src');
// The default build's manifest sits at the root (as before builds could be chosen), another build's in its folder.
const MANIFEST = BUILD === BASE_BUILD ? path.join(READABLE_ROOT, 'manifest.json') : path.join(READABLE_ROOT, 'v', BUILD, 'manifest.json');
const PRETTIER_OPTIONS = { parser: 'acorn', printWidth: 100, endOfLine: 'lf' };
const IDENT = /^[A-Za-z_$][\w$]*$/;

const sha1 = (s) => crypto.createHash('sha1').update(s).digest('hex');
const isNode = (v) => v && typeof v === 'object' && typeof v.type === 'string';

function parse(src) {
  return require('acorn').parse(src, { ecmaVersion: 'latest', sourceType: 'module' });
}

// Depth-first walk; fn(node, parents) with the ancestor chain (outermost first).
function walk(node, fn, parents = []) {
  if (!isNode(node)) return;
  fn(node, parents);
  parents.push(node);
  for (const k of Object.keys(node)) {
    const v = node[k];
    if (Array.isArray(v)) for (const c of v) walk(c, fn, parents);
    else if (isNode(v)) walk(v, fn, parents);
  }
  parents.pop();
}

// --- scope: names a non-Program ancestor binds -------------------------------------------------------
function patternNames(p, out) {
  if (!p) return out;
  if (p.type === 'Identifier') out.add(p.name);
  else if (p.type === 'ObjectPattern') for (const q of p.properties) patternNames(q.type === 'RestElement' ? q.argument : q.value, out);
  else if (p.type === 'ArrayPattern') for (const e of p.elements) patternNames(e, out);
  else if (p.type === 'RestElement') patternNames(p.argument, out);
  else if (p.type === 'AssignmentPattern') patternNames(p.left, out);
  return out;
}
// Lexical declarations (let/const/class/function) made directly by a statement list.
function lexicalNames(statements, out) {
  for (const s of statements) {
    const d = s && (s.type === 'ExportNamedDeclaration' ? s.declaration : s);
    if (!d) continue;
    if (d.type === 'VariableDeclaration' && d.kind !== 'var') for (const v of d.declarations) patternNames(v.id, out);
    if ((d.type === 'FunctionDeclaration' || d.type === 'ClassDeclaration') && d.id) out.add(d.id.name);
  }
  return out;
}
// `var` declarations anywhere in a function body, not crossing nested functions.
function varNames(node, out) {
  if (!isNode(node)) return out;
  if (/Function/.test(node.type)) return out;
  if (node.type === 'VariableDeclaration' && node.kind === 'var') for (const v of node.declarations) patternNames(v.id, out);
  for (const k of Object.keys(node)) {
    const v = node[k];
    if (Array.isArray(v)) for (const c of v) varNames(c, out);
    else if (isNode(v)) varNames(v, out);
  }
  return out;
}
const scopeCache = new WeakMap();
function bindings(n) {
  let s = scopeCache.get(n);
  if (s) return s;
  s = new Set();
  switch (n.type) {
    case 'FunctionDeclaration':
    case 'FunctionExpression':
    case 'ArrowFunctionExpression':
      for (const p of n.params) patternNames(p, s);
      if (n.type === 'FunctionExpression' && n.id) s.add(n.id.name);
      if (n.body.type === 'BlockStatement') { varNames(n.body, s); lexicalNames(n.body.body, s); }
      break;
    case 'ClassExpression':
      if (n.id) s.add(n.id.name);
      break;
    case 'BlockStatement':
    case 'StaticBlock':
      lexicalNames(n.body, s);
      break;
    case 'SwitchStatement':
      for (const c of n.cases) lexicalNames(c.consequent, s);
      break;
    case 'ForStatement':
      if (n.init && n.init.type === 'VariableDeclaration' && n.init.kind !== 'var') lexicalNames([n.init], s);
      break;
    case 'ForInStatement':
    case 'ForOfStatement':
      if (n.left.type === 'VariableDeclaration' && n.left.kind !== 'var') lexicalNames([n.left], s);
      break;
    case 'CatchClause':
      patternNames(n.param, s);
      break;
  }
  scopeCache.set(n, s);
  return s;
}
// True when `name` at this position resolves to something other than the module-level binding.
const shadowed = (name, parents) => parents.some((p) => p.type !== 'Program' && bindings(p).has(name));

// An Identifier that is a reference (not a property key, member name, label or import/export alias).
function isReference(n, parent) {
  if (!parent) return true;
  if (parent.type === 'MemberExpression' && parent.property === n && !parent.computed) return false;
  // (a shorthand `{ c }` has a separate value node, which is the reference)
  if ((parent.type === 'Property' || parent.type === 'MethodDefinition' || parent.type === 'PropertyDefinition') && parent.key === n && !parent.computed) return false;
  if ((parent.type === 'LabeledStatement' || parent.type === 'BreakStatement' || parent.type === 'ContinueStatement') && parent.label === n) return false;
  if (parent.type === 'ImportSpecifier' && parent.imported === n && parent.local !== n) return false;
  if (parent.type === 'ExportSpecifier' && parent.exported === n && parent.local !== n) return false;
  return true;
}

// --- decoders ------------------------------------------------------------------------------------
// `function c(a, d) { a = a - 0x16d; const e = b(); ... }` with `function b() { const q = [...]; ... }`.
function findDecoders(ast) {
  const out = [];
  for (const st of ast.body) {
    if (st.type !== 'FunctionDeclaration' || st.params.length !== 2) continue;
    const [s0, s1] = st.body.body;
    if (s0?.type !== 'ExpressionStatement' || s0.expression.type !== 'AssignmentExpression') continue;
    const r = s0.expression.right;
    if (!(r.type === 'BinaryExpression' && r.operator === '-' && r.right.type === 'Literal' && typeof r.right.value === 'number')) continue;
    const init = s1?.type === 'VariableDeclaration' ? s1.declarations[0].init : null;
    if (init?.type !== 'CallExpression' || init.callee.type !== 'Identifier' || init.arguments.length) continue;
    const prov = ast.body.find((x) => x.type === 'FunctionDeclaration' && x.id.name === init.callee.name && x.params.length === 0);
    if (prov) out.push({ name: st.id.name, node: st, provider: prov.id.name, provNode: prov });
  }
  return out;
}

// Rewrites one file's source text (unformatted). Returns { out, stats }.
function transform(src, rel = '<input>') {
  const ast = parse(src);
  const decs = findDecoders(ast);
  const edits = []; // [start, end, text]
  const stats = { decoders: decs.length, strings: 0, removed: 0, dotted: 0, numbers: 0, shadowed: 0 };
  const decoded = new Map(); // CallExpression node -> string
  for (const d of decs) {
    const ctx = vm.createContext({});
    vm.runInContext(src.slice(d.provNode.start, d.provNode.end) + '\n' + src.slice(d.node.start, d.node.end), ctx);
    const inDecoder = (parents) => parents.includes(d.node) || parents.includes(d.provNode);
    walk(ast, (n, parents) => {
      if (n.type !== 'CallExpression' || n.callee.type !== 'Identifier' || n.callee.name !== d.name || inDecoder(parents)) return;
      if (shadowed(d.name, parents)) { stats.shadowed++; return; }
      const a = n.arguments;
      if (a.length !== 1 || a[0].type !== 'Literal' || typeof a[0].value !== 'number') throw Error(`${rel}: decoder ${d.name} called with a non-literal at ${n.start}`);
      const v = ctx[d.name](a[0].value);
      if (typeof v !== 'string') throw Error(`${rel}: decoder ${d.name}(${a[0].raw}) returned ${typeof v}`);
      decoded.set(n, v);
      edits.push([n.start, n.end, JSON.stringify(v)]);
      stats.strings++;
    });
    for (const nm of [d.name, d.provider]) {
      let refs = 0;
      walk(ast, (n, parents) => {
        if (n.type !== 'Identifier' || n.name !== nm || inDecoder(parents) || shadowed(nm, parents)) return;
        const p = parents[parents.length - 1];
        if (!isReference(n, p)) return;
        if (p.type === 'CallExpression' && p.callee === n && decoded.has(p)) return;
        refs++;
      });
      if (refs) throw Error(`${rel}: ${nm} (string table of ${d.name}) is still referenced ${refs} time(s); refusing a partial rewrite`);
      const node = nm === d.name ? d.node : d.provNode;
      edits.push([node.start, node.end, '']);
      stats.removed++;
    }
  }
  walk(ast, (n, parents) => {
    // obj["name"] / obj[c(0x1)] -> obj.name  (identifier-shaped string keys only)
    if (n.type === 'MemberExpression' && n.computed) {
      const p = n.property;
      const v = p.type === 'Literal' && typeof p.value === 'string' ? p.value : decoded.get(p);
      if (typeof v !== 'string' || !IDENT.test(v)) return;
      if (n.object.type === 'Literal' && typeof n.object.value === 'number') return; // `1.x` would not parse
      const open = src.lastIndexOf('[', p.start), close = src.indexOf(']', p.end);
      // (the key may be parenthesised: `new Q[(c(0x2e4))]()`)
      if (open < n.object.end || !/^[\s(]*$/.test(src.slice(open + 1, p.start)) || !/^[\s)]*$/.test(src.slice(p.end, close))) throw Error(`${rel}: unexpected member syntax at ${n.start}`);
      const tail = /[\w$]/.test(src[close + 1] || '') ? ' ' : '';
      edits.push([open, close + 1, (n.optional ? '' : '.') + v + tail]);
      stats.dotted++;
      return;
    }
    // 0x16d -> 365, except as the object of `.x` (`0x1.toString` is valid, `1.toString` is not).
    if (n.type === 'Literal' && typeof n.value === 'number' && /^0[xX]/.test(n.raw)) {
      const parent = parents[parents.length - 1];
      if (parent && parent.type === 'MemberExpression' && parent.object === n && !parent.computed) return;
      edits.push([n.start, n.end, String(n.value)]);
      stats.numbers++;
    }
  });
  // Apply edits; an edit nested inside an earlier, wider one (a string inside a dotted member, a
  // number inside a removed decoder) is superseded by it.
  edits.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
  let out = '', pos = 0;
  for (const [s, e, t] of edits) {
    if (s < pos) continue;
    out += src.slice(pos, s) + t;
    pos = e;
  }
  out += src.slice(pos);
  return { out, stats };
}

async function format(code) {
  return require('prettier').format(code, PRETTIER_OPTIONS);
}

async function readableSource(src, rel) {
  const { out, stats } = transform(src, rel);
  return { text: await format(out), stats };
}

function listJs(dir) {
  const files = [];
  (function rd(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0))) {
      const f = path.join(d, e.name);
      if (e.isDirectory()) rd(f);
      else if (e.name.endsWith('.js')) files.push(path.relative(dir, f).split(path.sep).join('/'));
    }
  })(dir);
  return files;
}

const README = `# client-readable (generated — do not edit)

A readable copy of the mirrored client \`client/cdn-mct.tepaylink.vn/h5/v/${BUILD}/src/\`,
generated by \`server/scripts/deobfuscate-client.cjs\` (\`npm run client:readable\`). Each file has
its string-table calls replaced by the strings they return, identifier-shaped \`obj["x"]\` written as
\`obj.x\`, hex numbers written in decimal, and prettier formatting. Names stay minified. Behaviour is
identical: \`server/scripts/verify-readable-client.cjs\` (\`npm run client:verify\`) proves every
file AST-equal to the original with an independent string decoder.

The server serves these files in place of the obfuscated ones (\`CLIENT_READABLE=0\` serves the
mirror). Never edit them by hand: regenerate, and commit the tree with \`manifest.json\`.
See \`docs/CLIENT-CHUNKS.md\`.
`;

async function generate({ src = SRC, out = OUT, check = false, log = console.log } = {}) {
  const files = listJs(src);
  const manifest = {
    build: BUILD,
    generator: 'server/scripts/deobfuscate-client.cjs',
    acorn: require('acorn/package.json').version,
    prettier: require('prettier/package.json').version,
    files: {},
  };
  const total = { files: 0, decoders: 0, strings: 0, removed: 0, dotted: 0, numbers: 0, shadowed: 0 };
  const drift = [];
  for (const rel of files) {
    const text = fs.readFileSync(path.join(src, rel), 'utf8');
    const r = await readableSource(text, rel);
    manifest.files[rel] = { src: sha1(text), out: sha1(r.text), strings: r.stats.strings };
    total.files++;
    for (const k of Object.keys(r.stats)) total[k] += r.stats[k];
    const dst = path.join(out, rel);
    if (check) {
      if (!fs.existsSync(dst) || fs.readFileSync(dst, 'utf8') !== r.text) drift.push(rel);
    } else {
      fs.mkdirSync(path.dirname(dst), { recursive: true });
      fs.writeFileSync(dst, r.text);
    }
  }
  const have = fs.existsSync(out) ? listJs(out) : [];
  const stale = have.filter((rel) => !manifest.files[rel]);
  const manifestText = JSON.stringify(manifest, null, 1) + '\n';
  if (check) {
    drift.push(...stale.map((rel) => rel + ' (not in the mirror)'));
    if (!fs.existsSync(MANIFEST) || fs.readFileSync(MANIFEST, 'utf8') !== manifestText) drift.push('manifest.json');
  } else {
    for (const rel of stale) fs.rmSync(path.join(out, rel));
    if (out === OUT) {
      fs.writeFileSync(MANIFEST, manifestText);
      if (BUILD === BASE_BUILD) fs.writeFileSync(path.join(READABLE_ROOT, 'README.md'), README);
    }
  }
  log(JSON.stringify({ ...total, stale: stale.length, ...(check ? { drift } : {}) }));
  return { total, drift, manifest };
}

module.exports = { BUILD, SRC, OUT, MANIFEST, READABLE_ROOT, PRETTIER_OPTIONS, transform, format, readableSource, listJs, generate, findDecoders };

if (require.main === module) {
  const args = process.argv.slice(2);
  const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? path.resolve(args[i + 1]) : undefined; };
  generate({ src: opt('--src'), out: opt('--out'), check: args.includes('--check') })
    .then(({ drift }) => {
      if (drift.length) {
        console.error('client-readable is out of date (' + drift.slice(0, 10).join(', ') + (drift.length > 10 ? ', ...' : '') + '): run npm run client:readable');
        process.exit(1);
      }
    })
    .catch((e) => { console.error(e); process.exit(1); });
}
