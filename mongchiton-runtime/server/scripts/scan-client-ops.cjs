#!/usr/bin/env node
// Lists the packets a mirrored client build can send that no server module answers.
//   node server/scripts/scan-client-ops.cjs [--build=<id>] [--json] [--all] [--sizes]
// --sizes lists instead the call sites whose fixed-size body the codec would refuse (which closes the socket).
// --build defaults to CLIENT_BUILD (src/client-build.cjs); --all also prints the answered ones.
//
// Client side: every `….send(<op>, …)` of client-readable/v/<build>/src, including sends through local
// wrappers (a function that passes a parameter on as the op), with the op resolved through constants,
// enum objects and imports. Server side: the `id` comparisons inside the packet handlers of server/src
// (===, !==, ranges, includes/has, table lookups, switch), not any number that happens to be in the code.
// A row marked "size only" has an entry in the codec's size tables but no handler. "unresolved" are call
// sites whose op is computed; look at them by hand. Needs acorn (devDependency). docs/CLIENT-BUILDS.md.
const fs = require('node:fs');
const path = require('node:path');
const clientBuild = require('../src/client-build.cjs');

const ROOT = path.resolve(__dirname, '../..');
const SERVER = path.join(ROOT, 'server/src');
const UNKNOWN = Symbol('unknown');
// Functions that look at the packet id without answering it.
const GUARDS = new Set(['stops', 'validate', 'blocks', 'mutates']);

const walkFiles = (dir, ext, out = []) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walkFiles(p, ext, out); else if (p.endsWith(ext)) out.push(p);
  }
  return out;
};
const parse = (text, sourceType) => require('acorn').parse(text, { ecmaVersion: 'latest', sourceType, allowReturnOutsideFunction: true, allowHashBang: true });
function visit(node, fn, parents = []) {
  if (!node || typeof node.type !== 'string') return;
  fn(node, parents);
  parents.push(node);
  for (const k in node) {
    const v = node[k];
    if (Array.isArray(v)) for (const x of v) visit(x, fn, parents);
    else if (v && typeof v.type === 'string') visit(v, fn, parents);
  }
  parents.pop();
}
const keyOf = (p) => p.computed ? (p.key.type === 'Literal' ? String(p.key.value) : null) : p.key.name ?? String(p.key.value);
const isFn = (n) => /Function/.test(n.type);

// Scopes at function level: function node (null = the file) -> name -> initialisers. Parameters have none.
function scopes(ast) {
  const all = new Map([[null, new Map()]]);
  const put = (fn, name, init) => { const map = all.get(fn); if (!map.has(name)) map.set(name, []); if (init) map.get(name).push(init); };
  visit(ast, (n, parents) => {
    if (isFn(n)) {
      if (!all.has(n)) all.set(n, new Map());
      for (const q of n.params) { const x = q.type === 'AssignmentPattern' ? q.left : q; if (x.type === 'Identifier') put(n, x.name, null); }
    }
    const here = () => chainOf(parents)[0] || null;
    if (n.type === 'FunctionDeclaration' && n.id) put(here(), n.id.name, n);
    if (n.type === 'VariableDeclarator' && n.init) {
      if (n.id.type === 'Identifier') put(here(), n.id.name, n.init);
      else if (n.id.type === 'ObjectPattern') for (const p of n.id.properties) if (p.type === 'Property' && p.value.type === 'Identifier')
        put(here(), p.value.name, { type: 'MemberExpression', object: n.init, property: p.key, computed: false });
    } else if (n.type === 'AssignmentExpression' && n.operator === '=' && n.left.type === 'Identifier') {
      const owner = [...chainOf(parents), null].find((f) => all.get(f)?.has(n.left.name));
      if (owner !== undefined) put(owner, n.left.name, n.right); else put(null, n.left.name, n.right);
    }
  });
  return all;
}
const chainOf = (parents) => parents.filter(isFn).reverse(); // innermost first
// Looks a name up from a chain of functions outwards; `outside(name)` answers for imports.
function makeEnv(all, chain, outside, req, cache = new Map(), busy = new Set()) {
  return { require: req, lookup(name, depth) {
    for (let i = 0; i <= chain.length; i++) {
      const fn = i === chain.length ? null : chain[i], inits = all.get(fn)?.get(name);
      if (!inits) continue;
      const hit = cache.get(inits);
      if (hit) return hit;
      if (busy.has(inits) || !inits.length) return [UNKNOWN];
      busy.add(inits);
      const env = makeEnv(all, chain.slice(i), outside, req, cache, busy);
      const out = [...new Set(inits.flatMap((n) => values(n, env, depth + 1)))].slice(0, 400);
      busy.delete(inits);
      if (!busy.size) cache.set(inits, out);
      return out;
    }
    return outside(name, depth);
  } };
}
// The possible values of an expression: numbers, plain objects and arrays, or UNKNOWN.
function values(node, env, depth = 0) {
  if (!node || depth > 12) return [UNKNOWN];
  const go = (n) => values(n, env, depth + 1);
  switch (node.type) {
    case 'Literal': return [node.value];
    case 'UnaryExpression': return node.operator === '-' ? go(node.argument).map((v) => typeof v === 'number' ? -v : UNKNOWN) : [UNKNOWN];
    case 'ConditionalExpression': return [...go(node.consequent), ...go(node.alternate)];
    case 'LogicalExpression': return [...go(node.left), ...go(node.right)];
    case 'ArrayExpression': return [node.elements.flatMap((e) => !e ? [] : e.type === 'SpreadElement' ? go(e.argument).flatMap((v) => Array.isArray(v) ? v : [UNKNOWN]) : go(e))];
    case 'ObjectExpression': {
      const o = {};
      for (const p of node.properties) {
        if (p.type === 'SpreadElement') { for (const v of go(p.argument)) if (v && typeof v === 'object') Object.assign(o, v); continue; }
        const k = keyOf(p) ?? go(p.key).find((v) => typeof v === 'number' || typeof v === 'string');
        if (k !== undefined && k !== null) { const v = isFn(p.value) ? [p.value] : go(p.value); o[k] = v.length === 1 ? v[0] : { __any: v }; }
      }
      return [o];
    }
    case 'NewExpression': return node.callee.name === 'Set' && node.arguments[0] ? go(node.arguments[0]) : node.callee.name === 'Set' ? [[]] : [UNKNOWN];
    case 'Identifier': return env.lookup(node.name, depth);
    case 'MemberExpression': {
      const keys = node.computed ? go(node.property) : [node.property.name];
      return go(node.object).flatMap((o) => {
        if (!o || typeof o !== 'object') return [UNKNOWN];
        return keys.flatMap((k) => {
          const v = k === UNKNOWN ? Object.values(o) : typeof k === 'string' || typeof k === 'number' ? [o[k]] : [undefined];
          return v.flatMap((x) => x === undefined ? [UNKNOWN] : x && x.__any ? x.__any : [x]);
        });
      });
    }
    case 'CallExpression': {
      const c = node.callee;
      if (c.type === 'Identifier' && c.name === 'require' && env.require) return [env.require(node.arguments[0])];
      if (c.type === 'MemberExpression' && c.object.name === 'Object') {
        const v = go(node.arguments[0]);
        if (c.property.name === 'freeze') return v;
        if (c.property.name === 'keys') return v.map((o) => o && typeof o === 'object' ? Object.keys(o) : UNKNOWN);
        if (c.property.name === 'values') return v.map((o) => o && typeof o === 'object' ? Object.values(o) : UNKNOWN);
      }
      if (c.type === 'MemberExpression' && c.property.name === 'map' && node.arguments[0]?.name === 'Number') return go(c.object).map((a) => Array.isArray(a) ? a.map(Number) : UNKNOWN);
      return [UNKNOWN];
    }
    default: return [UNKNOWN];
  }
}
const numbers = (vals) => vals.flatMap((v) => Array.isArray(v) ? v : v instanceof Set ? [...v] : [v]).filter(Number.isInteger);

// The body a call site writes: [[method, value or null]...], or null when it has text, a loop or a branch.
const WIDTH = { u8: 1, i8: 1, u16: 2, i16: 2, u32: 4, i32: 4, f32: 4, f64: 8, i64: 8 };
function shape(fn, env) {
  if (!fn) return [];
  if (!isFn(fn) || fn.params.length !== 1 || fn.params[0].type !== 'Identifier') return null;
  const w = fn.params[0].name, out = []; let plain = true, used = 0;
  const root = (n) => { while (n.type === 'CallExpression' && n.callee.type === 'MemberExpression') n = n.callee.object; return n; };
  visit(fn.body, (n, parents) => {
    if (n.type === 'Identifier' && n.name === w) { used++; if (parents.some((q) => /^(For|While|If|Conditional|Logical|Switch)/.test(q.type) || isFn(q))) plain = false; }
    if (n.type !== 'CallExpression' || n.callee.type !== 'MemberExpression' || root(n).name !== w) return;
    if (!WIDTH[n.callee.property.name]) { plain = false; return; }
    const v = numbers(values(n.arguments[0], env));
    out.push([n.callee.property.name, v.length === 1 ? v[0] : null, n.end]);
  });
  const chains = new Set(out.map((v) => v[2])).size;
  return plain && used && chains ? out.sort((a, b) => a[2] - b[2]).map(([m, v]) => [m, v]) : null;
}
const bodyOf = (fields) => Buffer.concat(fields.map(([m, v]) => { const b = Buffer.alloc(WIDTH[m]); if (v) for (let i = b.length - 1, x = Math.abs(v); i >= 0; i--, x = Math.floor(x / 256)) b[i] = x & 255; return b; }));

// ---------- client ----------
function clientOps(build) {
  const dir = path.join(ROOT, 'client-readable', clientBuild.dirOf(build), 'src');
  if (!fs.existsSync(dir)) throw Error(`no readable copy of build ${build}: run CLIENT_BUILD=${build} npm run client:readable`);
  const mods = new Map();
  for (const file of walkFiles(dir, '.js')) {
    const rel = path.relative(dir, file), ast = parse(fs.readFileSync(file, 'utf8'), 'module');
    const m = { rel, ast, scopes: scopes(ast), imports: new Map(), exports: new Map(), wrappers: new Map(), calls: [], fns: [] };
    for (const n of ast.body) {
      if (n.type === 'ImportDeclaration') for (const s of n.specifiers) if (s.imported) m.imports.set(s.local.name, [path.posix.join(path.posix.dirname(rel), n.source.value), s.imported.name]);
      if (n.type === 'ExportNamedDeclaration') for (const s of n.specifiers) m.exports.set(s.exported.name, s.local.name);
    }
    const cache = new Map(), busy = new Set();
    m.envAt = (chain) => makeEnv(m.scopes, chain, (name, depth) => {
      const imp = m.imports.get(name), from = imp && mods.get(imp[0]);
      return from ? from.envAt([]).lookup(from.exports.get(imp[1]) || imp[1], depth + 1) : [UNKNOWN];
    }, undefined, cache, busy);
    visit(ast, (n, parents) => {
      if (n.type !== 'CallExpression' || !n.arguments.length) return;
      const c = n.callee.type === 'ChainExpression' ? n.callee.expression : n.callee;
      const name = c.type === 'Identifier' ? c.name : c.type === 'MemberExpression' ? (c.computed ? c.property.value : c.property.name) : null;
      if (name) m.calls.push({ n, name, member: c.type === 'MemberExpression', self: c.object?.type === 'ThisExpression', chain: chainOf(parents), fns: parents.map((p, i) => isFn(p) ? [p, parents[i - 1], parents[i - 2]] : null).filter(Boolean).reverse() });
    });
    mods.set(rel, m);
  }
  // Wrappers: functions that pass a parameter on as the op of a send, node -> parameter index. A call by name is
  // matched through its scope; a call of a member only within the file, by the member's name.
  const wrap = new Map();
  const binding = (m, chain, name) => { for (const fn of [...chain, null]) { const i = m.scopes.get(fn)?.get(name); if (i) return i; } return []; };
  const memberOf = (up) => up?.type === 'Property' || up?.type === 'MethodDefinition' ? keyOf(up)
    : up?.type === 'AssignmentExpression' && up.left.type === 'MemberExpression' ? up.left.property.name : null;
  const opArg = (m, c) => {
    // `this.send` is a panel's own method (often "send my form"): an op only when that method passes it on.
    if (c.member) return c.name === 'send' && !c.self ? c.n.arguments[0] : m.wrappers.has(c.name) ? c.n.arguments[m.wrappers.get(c.name)] || null : null;
    for (const init of binding(m, c.chain, c.name)) if (wrap.has(init)) return c.n.arguments[wrap.get(init)] || null;
    return null;
  };
  for (let changed = true; changed;) {
    changed = false;
    for (const m of mods.values()) for (const c of m.calls) {
      if (c.passesOn) continue;
      const arg = opArg(m, c);
      if (!arg || arg.type !== 'Identifier') continue;
      const at = c.fns.find(([fn]) => m.scopes.get(fn).has(arg.name));
      const i = at ? at[0].params.findIndex((p) => (p.type === 'AssignmentPattern' ? p.left : p).name === arg.name) : -1;
      if (i < 0) continue;
      c.passesOn = changed = true;
      wrap.set(at[0], i);
      const member = memberOf(at[1]);
      if (member) m.wrappers.set(member, i);
    }
  }
  // The core enum (`[w] = "C." + q` registers its names). Numbers under 100 outside it are the sub-ops of one
  // packet, sent through a store that has its own `send` (Sư đồ's 878).
  const core = new Set();
  for (const m of mods.values()) visit(m.ast, (n, parents) => {
    if (n.type !== 'BinaryExpression' || n.left.value !== 'C.') return;
    const loop = parents.findLast((q) => q.type === 'ForOfStatement');
    if (loop) for (const v of values(loop.right.arguments?.[0], m.envAt(chainOf(parents)))) if (v && typeof v === 'object') for (const x of Object.values(v)) core.add(x);
  });
  const names = new Map(); // the client's own enum names, for the report
  for (const m of mods.values()) visit(m.ast, (n) => {
    if (n.type !== 'ObjectExpression') return;
    for (const p of n.properties) if (p.type === 'Property' && p.value.type === 'Literal' && Number.isInteger(p.value.value) && /^[A-Z]/.test(keyOf(p) || '')) names.set(m.rel + ':' + p.value.value, keyOf(p));
  });
  // `this.kind.code.view`: the table arrives in a constructor. Take every `code: <table>` property that has the key.
  const byProperty = (arg) => {
    if (arg.type !== 'MemberExpression' || arg.computed || arg.object.type !== 'MemberExpression' || arg.object.computed) return [];
    return numbers((tables.get(arg.object.property.name) || []).flatMap(([m, chain, node]) => values(node, m.envAt(chain)).map((o) => o && typeof o === 'object' ? o[arg.property.name] : UNKNOWN)));
  };
  const tables = new Map();
  for (const m of mods.values()) visit(m.ast, (n, parents) => {
    if (n.type !== 'Property' || n.computed || isFn(n.value)) return;
    const k = keyOf(n);
    if (k === 'code' || k === 'codes' || k === 'ops') { if (!tables.has(k)) tables.set(k, []); tables.get(k).push([m, chainOf(parents), n.value]); }
  });
  const sent = new Map(), unresolved = [];
  for (const m of mods.values()) for (const c of m.calls) {
    const arg = opArg(m, c);
    if (!arg) continue;
    if (c.passesOn) continue;
    const direct = numbers(values(arg, m.envAt(c.chain)));
    const nums = (direct.length ? direct : byProperty(arg)).filter((v) => v >= 100 || core.has(v));
    const text = arg.type === 'MemberExpression' && arg.property.name ? arg.property.name : '';
    if (!nums.length) { if ((c.name === 'send' || !c.member) && !/Array|Object|New|Template|Function|Literal|Unary/.test(arg.type) && values(arg, m.envAt(c.chain)).includes(UNKNOWN)) unresolved.push({ file: m.rel, call: c.name, at: c.n.start }); continue; }
    for (const op of nums) {
      if (!sent.has(op)) sent.set(op, { op, name: '', files: new Set() });
      const row = sent.get(op);
      row.files.add(m.rel);
      const next = c.n.arguments[c.n.arguments.indexOf(arg) + 1], body = shape(next, m.envAt(c.chain));
      if (body && nums.length === 1) (row.shapes ||= []).push({ body, file: m.rel, at: c.n.start });
      if (!row.name) row.name = text && nums.length === 1 ? text : names.get(m.rel + ':' + op) || '';
    }
  }
  return { sent, unresolved };
}

// ---------- server ----------
function serverOps() {
  const handled = new Map();
  const add = (op, file) => { if (Number.isInteger(op)) { if (!handled.has(op)) handled.set(op, new Set()); handled.get(op).add(file); } };
  for (const file of walkFiles(SERVER, '.cjs')) {
    const rel = path.relative(SERVER, file);
    if (/^(client|admin|data|assets|auth)\//.test(rel) || rel === 'network/codec.cjs' || rel === 'gameplay/dead-policy.cjs') continue;
    const ast = parse(fs.readFileSync(file, 'utf8'), 'script'), all = scopes(ast), cache = new Map(), busy = new Set();
    const req = (arg) => arg?.type === 'Literal' && /^\.{1,2}\//.test(arg.value) ? require(path.resolve(path.dirname(file), arg.value)) : UNKNOWN;
    let env = null; // of the node being visited
    const isId = (n) => n?.type === 'Identifier' && n.name === 'id';
    const isPacketFn = (fn, up) => {
      const names = fn.params.map((p) => p.name), name = fn.id?.name || up?.id?.name || (up?.key && up.key.name) || '';
      return names.includes('id') && names.includes('b') && !GUARDS.has(name);
    };
    const bound = (n) => {
      if (n?.type !== 'BinaryExpression') return null;
      const flip = { '<': '>', '>': '<', '<=': '>=', '>=': '<=' };
      const [other, op] = isId(n.left) ? [n.right, n.operator] : isId(n.right) ? [n.left, flip[n.operator]] : [];
      const v = op && flip[op] ? numbers(values(other, env)) : [];
      return v.length === 1 ? { op, v: v[0] } : null;
    };
    visit(ast, (n, parents) => {
      const k = parents.findLastIndex((p, i) => isFn(p) && (p.params.some((q) => q.name === 'id') || i < 0));
      if (rel === 'app.cjs' ? k >= 0 : k < 0 || !isPacketFn(parents[k], parents[k - 1])) return;
      env = makeEnv(all, chainOf(parents), () => [UNKNOWN], req, cache, busy);
      if (n.type === 'BinaryExpression' && /^[!=]==?$/.test(n.operator)) {
        const other = isId(n.left) ? n.right : isId(n.right) ? n.left : null;
        if (other) for (const v of numbers(values(other, env))) add(v, rel);
      } else if (n.type === 'LogicalExpression') {
        const a = bound(n.left), b = bound(n.right);
        if (!a || !b) return;
        const [lo, hi] = a.op[0] === '>' ? [a, b] : [b, a];
        if (lo.op[0] !== '>' || hi.op[0] !== '<') return;
        const out = n.operator === '||'; // `id < a || id > b` guards the range [a, b]
        const from = out ? hi.v + (hi.op === '<=' ? 1 : 0) : lo.v + (lo.op === '>' ? 1 : 0);
        const to = out ? lo.v - (lo.op === '>=' ? 1 : 0) : hi.v - (hi.op === '<' ? 1 : 0);
        if (to - from < 200) for (let v = from; v <= to; v++) add(v, rel);
      } else if (n.type === 'CallExpression' && n.callee.type === 'MemberExpression' && ['includes', 'has'].includes(n.callee.property.name) && isId(n.arguments[0])) {
        for (const v of numbers(values(n.callee.object, env))) add(v, rel);
      } else if (n.type === 'MemberExpression' && n.computed && isId(n.property)) {
        for (const o of values(n.object, env)) if (o && typeof o === 'object') for (const key of Object.keys(o)) if (/^\d+$/.test(key)) add(Number(key), rel);
      } else if (n.type === 'SwitchStatement' && isId(n.discriminant)) {
        for (const c of n.cases) if (c.test) for (const v of numbers(values(c.test, env))) add(v, rel);
      }
    });
  }
  return handled;
}
// The codec answers a length no real packet has with an error for every id in its tables.
function sized(op) {
  const { validate } = require('../src/network/codec.cjs');
  try { validate(op, Buffer.alloc(64999)); return false; } catch (e) { return /length|direction/.test(e.message) || e.code === 'ERR_OUT_OF_RANGE'; }
}

function refused(build = clientBuild.BUILD) {
  const { validate } = require('../src/network/codec.cjs'), out = [];
  for (const { op, shapes = [] } of clientOps(build).sent.values()) for (const s of shapes) {
    try { validate(op, bodyOf(s.body)); } catch (e) { out.push({ op, body: s.body.map(([m, v]) => m + (v === null ? '' : '=' + v)).join(' '), file: s.file, at: s.at, error: e.message }); }
  }
  return out.sort((a, b) => a.op - b.op);
}

function scan(build = clientBuild.BUILD) {
  const { sent, unresolved } = clientOps(build), handled = serverOps();
  const rows = [...sent.values()].sort((a, b) => a.op - b.op).map((r) => ({
    op: r.op, name: r.name, files: [...r.files].sort(), handlers: [...(handled.get(r.op) || [])], sizeOnly: !handled.has(r.op) && sized(r.op),
  }));
  return { build, sent: rows.length, missing: rows.filter((r) => !r.handlers.length), answered: rows.filter((r) => r.handlers.length), unresolved };
}

if (require.main === module) {
  const arg = process.argv.find((a) => a.startsWith('--build='));
  if (process.argv.includes('--sizes')) {
    for (const x of refused(arg ? arg.slice(8) : undefined)) console.log(`${x.op}  (${x.body})  ${x.file}@${x.at}  ${x.error}`);
    return;
  }
  const r = scan(arg ? arg.slice(8) : undefined);
  if (process.argv.includes('--json')) console.log(JSON.stringify(r, null, 1));
  else {
    const line = (x) => `${String(x.op).padStart(6)}  0x${x.op.toString(16).padEnd(6)} ${(x.name || '?').padEnd(20)} ${x.files.join(', ')}${x.sizeOnly ? '  [size only]' : ''}${x.handlers.length ? '  <- ' + x.handlers.join(', ') : ''}`;
    console.log(`build ${r.build}: ${r.sent} client packets, ${r.missing.length} without a handler, ${r.unresolved.length} call sites unresolved\n`);
    for (const x of process.argv.includes('--all') ? [...r.missing, ...r.answered] : r.missing) console.log(line(x));
    if (r.unresolved.length) console.log('\nunresolved: ' + r.unresolved.map((u) => `${u.file}@${u.at}(${u.call})`).join(' '));
  }
}
module.exports = { scan, refused, clientOps, serverOps };
