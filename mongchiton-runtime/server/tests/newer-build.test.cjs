// What changes on the wire when the server hands out client build 29ee050459b0 (docs/CLIENT-BUILDS.md), against the base build 7c1bebf98598.
const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const path = require('node:path');

// Runs `code` in a process of that build, with `boot` and a JSON reply through `out`.
function on(build, code) {
  const text = execFileSync(process.execPath, ['-e', `const {boot}=require('./server/tests/fixtures/game.cjs');const out=v=>process.stdout.write('\\n@@'+JSON.stringify(v));${code};process.exit(0)`],
    { cwd: path.join(__dirname, '../..'), env: { ...process.env, CLIENT_BUILD: build }, encoding: 'utf8' });
  return JSON.parse(text.split('\n@@')[1]);
}
const both = code => [on('7c1bebf98598', code), on('29ee050459b0', code)];

test('longer bodies, extra tabs and skills on the newer build only', () => {
  const [was, now] = both(`const g=boot();g.game.weapon.login(g.ws);g.pkt(g.ws,1980,w=>w.i32(0).u8(0));require('./server/src/gameplay/unlocks.cjs')({send:(w,i,f)=>{}});
    out({weapon:g.got(795).at(-1).length,power:g.got(1990)[0].length,open:require('./server/src/gameplay/unlocks.cjs').OPEN,npc:require('./server/src/data/npc-menus.cjs').load().rows(1708).map(f=>f.id)})`);
  assert.equal(was.weapon, 3); assert.equal(now.weapon, 4); assert.equal(now.power - was.power, 36);
  assert.deepEqual(now.open.filter(id => !was.open.includes(id)), [...Object.values(require('../src/gameplay/unlocks.cjs').NEWER_FEATURE), ...require('../src/gameplay/extra-systems.cjs').newerFeatures]);
  assert.equal(was.npc.includes(62), false); assert.deepEqual(now.npc.filter(id => !was.npc.includes(id)), [62]);
});

test('a role that used the new panels is harmless on the base build', () => {
  const [was, now] = both(`const g=boot({role:{qixuan:{shown:992001,items:[{id:992001,effect:992001,name:'x',end:0}]},known:{80200280:{level:1,slot:0}},
    inventory:{pages:2,cooldown:0,originalCatalogVersion:2,slots:[{slot:26,id:723929,count:1}]}}});g.game.lucLong.login(g.ws);g.game.flying.login(g.ws);
    out({known:!!g.ws.role.known[80200280],atk:g.game.stats(g.ws.role).atk,look:require('./server/src/gameplay/appearance.cjs').entries(g.ws.role).filter(e=>e.kind===41)})`);
  assert.equal(was.known, false); assert.equal(now.known, true); assert.ok(now.atk - was.atk > 1e7);
  assert.deepEqual([was.look, now.look], [[], [{ kind: 41, avatar: 992001 }]]);
});

test('Hiệu ứng bay: a box gives an effect, the choice is shown to everyone near', () => {
  const now = on('29ee050459b0', `const g=boot({players:2,role:{inventory:{pages:2,cooldown:0,originalCatalogVersion:2,slots:[{slot:100,id:991817,count:1}]}}});
    g.pkt(g.ws,260,w=>w.i32(991817).i16(100).i32(1));const q=g.ws.role.qixuan;const seen=g.got(116,g.wss[1]).length;g.pkt(g.ws,3230,w=>w.i32(-1));
    out({days:Math.round((q.items[0].end-Date.now())/864e5),shown:q.shown,left:g.ws.role.inventory.slots.length,seen,after:g.got(116,g.wss[1]).length,open:g.got(3231)[0].at(-1)})`);
  assert.deepEqual(now, { days: 30, shown: -1, left: 0, seen: 1, after: 2, open: 1 });
});
