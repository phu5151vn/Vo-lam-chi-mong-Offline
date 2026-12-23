// Runs the packet readers of the newer client itself on a body the server wrote: `read('chunk-X.js', 'ls', body)`.
// The functions are cut out of the readable client by name; what they refer to is looked up in the same file.
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const SRC = path.join(__dirname, '../../../client-readable/v/29ee050459b0/src/');
const files = new Map();
const PAIRS = { '{': '}', '[': ']', '(': ')' };
// The balanced piece of `text` that starts at the bracket at `at`.
function piece(text, at) {
  const open = text[at], close = PAIRS[open]; let depth = 0;
  for (let i = at; i < text.length; i++) { if (text[i] === open) depth++; else if (text[i] === close && !--depth) return text.slice(at, i + 1); }
  throw Error('unbalanced');
}
function scopeOf(file) {
  if (files.has(file)) return files.get(file);
  const text = fs.readFileSync(SRC + file, 'utf8'), known = new Map();
  const find = name => {
    if (known.has(name)) return known.get(name);
    const q = name.replace(/\\/g, '').replace(/\$/g, '\\$');   // `$n` is an ordinary name there
    let m = new RegExp(`function ${q}\\(([^)]*)\\) \\{`).exec(text), value;
    if (m) value = make(`(function (${m[1]}) ${piece(text, m.index + m[0].length - 1)})`);
    else if ((m = new RegExp(`(?:var|const|let|,|^)\\s+${q} = (-?[\\d.]+)[,;]`, 'm').exec(text))) value = Number(m[1]);
    else if ((m = new RegExp(`(?:var|const|let|,|^)\\s+${q} = (\\[|Object\\.freeze\\()`, 'm').exec(text))) { const at = text.indexOf(m[1].at(-1), m.index + m[0].length - 1); value = make((m[1] === '[' ? '' : 'Object.freeze') + piece(text, at)); }
    else throw Error(`${name} not found in ${file}`);
    known.set(name, value); return value;
  };
  const scope = new Proxy({}, { has: (_, key) => typeof key === 'string' && key !== 'code' && !(key in globalThis), get: (_, key) => (typeof key === 'string' ? find(key) : undefined) });
  const make = code => new Function('scope', 'code', `with (scope) { return ${code}; }`)(scope);
  files.set(file, find); return find;
}
function body(b) {
  let at = 0; const step = n => (at += n) - n;
  return { u8: () => b.readUInt8(step(1)), i8: () => b.readInt8(step(1)), u16: () => b.readUInt16BE(step(2)), i16: () => b.readInt16BE(step(2)), i32: () => b.readInt32BE(step(4)), u32: () => b.readUInt32BE(step(4)),
    i64: () => Number(b.readBigInt64BE(step(8))), f64: () => b.readDoubleBE(step(8)), str() { const n = this.u16(); return b.toString('utf8', step(n), at); }, get left() { return b.length - at; }, bad: false };
}
// The object the client makes of the body; fails when bytes are missing or left over.
function read(file, name, b) {
  const q = body(b), out = scopeOf(file)(name)(q);
  assert.equal(q.left, 0, `${name}: ${q.left} bytes left`);
  return out;
}
module.exports = { read, KUNGFU: 'chunk-IIAFS7UF.js', MAIN: 'main.js' };
