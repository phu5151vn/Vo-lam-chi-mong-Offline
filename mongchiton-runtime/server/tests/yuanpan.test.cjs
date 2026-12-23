// Bàn quay may mắn: refusals, old saves, a full bag and the admin edit. The main flow is in medals.test.cjs.
process.env.CLIENT_BUILD = '29ee050459b0';
const test = require('node:test');
const assert = require('node:assert/strict');
const { Writer, validate } = require('../src/network/codec.cjs');
const makeYuanpan = require('../src/gameplay/yuanpan.cjs');
const { reader } = require('./fixtures/reader.cjs');
const { ACTIONS, AdminError } = require('../src/admin/actions.cjs');
const { rules } = makeYuanpan, PRIZES = rules.wheels[9953].prizes;

function setup(slots = [], role = {}, grant = () => true) {
  const sent = [], ws = { ready: true, role: { inventory: { slots: slots.map(([id, count = 1], i) => ({ slot: 100 + i, id, count })) }, ...role } };
  const m = makeYuanpan({ send: (_, id, fn) => { const w = new Writer(); fn(w); sent.push({ id, b: w.bytes() }); }, grant, random: () => 0 });
  return { m, ws, r: ws.role, spin: mode => { m.handle(ws, 3182, Buffer.from([mode])); return sent.filter(p => p.id === 3183).at(-1).b; }, claim: () => { m.handle(ws, 3184, Buffer.alloc(0)); return sent.filter(p => p.id === 3185).at(-1).b; } };
}

test('the codec holds the body sizes the client sends', () => {
  for (const [id, size] of [[3180, 4], [3182, 1], [3184, 0], [74275, 5]]) { validate(id, Buffer.alloc(size)); assert.throws(() => validate(id, Buffer.alloc(size + 1)), /length/); }
});
test('no stone, no turn; turning once more needs its own stone', () => {
  assert.equal(setup().spin(0)[0], 0);
  const s = setup([[9953]]); assert.equal(s.spin(0)[0], 1); const { prize } = s.r.yuanpan;
  assert.equal(s.spin(1)[0], 0); assert.equal(s.r.yuanpan.prize, prize);
});
test('a save of the older wheel starts clean', () => {
  for (const yuanpan of [{ waiting: true, o: 3, owned: { 308353: true } }, { stone: 9953, prize: 42 }]) assert.deepEqual(makeYuanpan.init({ yuanpan }), { stone: 9953, prize: 0 });
});
test('a worn, stored or mailed medal is not rolled', () => {
  const s = setup([[9953]], { depot: { slots: [{ id: PRIZES[1] }] }, mail: { list: [{ items: [{ id: PRIZES[2] }], gotLines: 0 }] } });
  s.r.inventory.slots.push({ slot: 53, id: PRIZES[0], count: 1 });
  s.spin(0); assert.equal(s.r.yuanpan.prize, PRIZES[3]);
});
test('a full bag keeps the medal waiting', () => {
  let room = false; const s = setup([[9953]], {}, () => room); s.spin(0); const { prize } = s.r.yuanpan;
  let q = reader(s.claim()); assert.deepEqual([q.u8(), q.i32()], [0, 0]); assert.equal(s.r.yuanpan.prize, prize);
  room = true; q = reader(s.claim()); assert.deepEqual([q.u8(), q.i32()], [1, prize]); assert.equal(s.r.yuanpan.prize, 0);
});
test('the admin edit sets the wheel and the waiting medal', () => {
  const r = { inventory: { slots: [{ slot: 100, id: PRIZES[0], count: 1 }] } }, run = b => ACTIONS.yuanpan.run(r, b);
  assert.match(run({ stone: 9953, prize: PRIZES[1] }), /đang chờ nhận/); assert.deepEqual(r.yuanpan, { stone: 9953, prize: PRIZES[1] });
  for (const b of [{}, { stone: 1 }, { stone: 722245, prize: PRIZES[1] }, { stone: 9953, prize: PRIZES[0] }]) assert.throws(() => run(b), AdminError);
  assert.deepEqual(r.yuanpan, { stone: 9953, prize: PRIZES[1] });
  run({ stone: 722245 }); assert.deepEqual(r.yuanpan, { stone: 722245, prize: 0 });
  run({ clear: true }); assert.equal(r.yuanpan, undefined);
});
