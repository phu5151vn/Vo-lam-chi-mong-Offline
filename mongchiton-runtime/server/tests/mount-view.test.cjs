// C2500 / S2511, one mount of anyone, its bytes read back by both builds' own reader.
const { test } = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const { boot } = require('./fixtures/game.cjs');
const { NEWER } = require('../src/client-build.cjs');

// client-readers.cjs stays inside one file and one build; these readers call imported ones (item records), so the names
// are followed through the imports here.
const ROOT = path.join(__dirname, '../../client-readable/v/'), PAIRS = { '{': '}', '[': ']', '(': ')' };
function client(build) {
  const texts = new Map(), scopes = new Map(), text = f => { if (!texts.has(f)) texts.set(f, fs.readFileSync(`${ROOT}${build}/src/${f}`, 'utf8')); return texts.get(f); };
  const names = list => list.split(',').map(s => s.trim().split(/\s+as\s+/)).map(([a, b]) => [a, b || a]);
  const piece = (t, at) => { let depth = 0; for (let i = at; i < t.length; i++) { if (t[i] === t[at]) depth++; else if (t[i] === PAIRS[t[at]] && !--depth) return t.slice(at, i + 1); } throw Error('unbalanced'); };
  function find(file, name) {
    const { known, make } = scope(file), t = text(file), q = name.replace(/\$/g, '\\$');
    if (known.has(name)) return known.get(name);
    let value, m;
    for (const [, list, from] of t.matchAll(/import \{([^}]*)\} from "\.\/([^"]+)"/g)) {
      const hit = names(list).find(v => v[1] === name);
      if (hit) { const out = [...text(from).matchAll(/export \{([^}]*)\}/g)].flatMap(v => names(v[1])).find(v => v[1] === hit[0]); value = find(from, out[0]); known.set(name, value); return value; }
    }
    if ((m = new RegExp(`function ${q}\\(([^)]*)\\) \\{`).exec(t))) value = make(`(function (${m[1]}) ${piece(t, m.index + m[0].length - 1)})`);
    else if ((m = new RegExp(`(?:var|const|let|,|^)\\s+${q} = (-?[\\d.]+)[,;]`, 'm').exec(t))) value = Number(m[1]);
    else if ((m = new RegExp(`(?:var|const|let|,|^)\\s+${q} = (Object\\.freeze\\(|[[{])`, 'm').exec(t))) value = make(`(${m[1].slice(0, -1)}${piece(t, m.index + m[0].length - 1)})`);
    else throw Error(`${name} not found in ${file}`);
    known.set(name, value); return value;
  }
  function scope(file) {
    if (scopes.has(file)) return scopes.get(file);
    const proxy = new Proxy({}, { has: (_, key) => typeof key === 'string' && key !== 'code' && !(key in globalThis), get: (_, key) => (typeof key === 'string' ? find(file, key) : undefined) });
    const made = { known: new Map(), make: code => new Function('scope', 'code', `with (scope) { return ${code}; }`)(proxy) };
    scopes.set(file, made); return made;
  }
  return find;
}
const NEW = client('29ee050459b0'), BASE = client('7c1bebf98598');
function open(b) {
  let at = 0; const step = n => (at += n) - n;
  return { u8: () => b.readUInt8(step(1)), i8: () => b.readInt8(step(1)), u16: () => b.readUInt16BE(step(2)), i16: () => b.readInt16BE(step(2)), i32: () => b.readInt32BE(step(4)), u32: () => b.readUInt32BE(step(4)),
    i64: () => Number(b.readBigInt64BE(step(8))), f64: () => b.readDoubleBE(step(8)), str() { const n = this.u16(); return b.toString('utf8', step(n), at); }, get left() { return b.length - at; }, bad: false };
}
// Read to the last byte: a reader that would stop early or run over fails here.
function done(q, value) { assert.equal(q.left, 0, `${q.left} bytes left`); assert.equal(q.bad, false); return value; }
const read = (find, file, name, b) => { const q = open(b); return done(q, find(file, name)(q)); };


const view = (where, role, id) => { const b = Buffer.alloc(9); b[0] = where; b.writeInt32BE(role, 1); b.writeInt32BE(id, 5); return b; };
test('a stabled, a stored and a ranked mount can be looked at; the owner is not changed', () => {
  const g = boot({ players: 2 }), [a, b] = g.wss;
  b.role.mounts = { maxSlot: 3, rideId: 2, fightId: 0, list: [{ id: 1, horseId: 12111, grade: 1 }, { id: 2, horseId: 12511, grade: 5, gear: [{ slot: 1, id: 101611, count: 1 }] }] };
  b.role.depot = { pages: 1, copper: 0, slots: [], mounts: [{ id: 7, horseId: 12111, grade: 3 }] };
  const before = JSON.stringify([b.role.mounts, b.role.depot]);
  const ask = (...v) => { g.clear(); g.game.handle(a, 2500, view(...v)); const p = g.packets.find(v => v.id === 2511).b; return NEWER ? read(NEW, 'chunk-3TNL7DKS.js', 'qo', p) : read(BASE, 'chunk-GUVND3HU.js', 'Ye', p); };
  const own = ask(1, b.role.id, 2);
  assert.deepEqual([own.where, own.role, own.mount.id, own.mount.horseId, own.mount.grade, own.mount.gear.length, own.online], [1, b.role.id, 2, 12511, 5, 1, true]);
  assert.equal(ask(0, b.role.id, 7).mount.grade, 3);
  assert.equal(ask(0, b.role.id, 99).mount, null);
  assert.equal(ask(2, b.role.id, 99).mount.id, 2);
  g.clients.delete(b);
  assert.equal(ask(2, b.role.id, 1).online, false);
  assert.equal(JSON.stringify([b.role.mounts, b.role.depot]), before);
});
