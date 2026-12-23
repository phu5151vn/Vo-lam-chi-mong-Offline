// Every material the character systems ask for can be had without the admin page: a shop sells it or something drops it.
process.env.CLIENT_BUILD = '29ee050459b0'; // the build that uses every one of them
const test = require('node:test');
const assert = require('node:assert/strict');
const inventory = require('../src/gameplay/inventory.cjs');
const { shops } = require('../src/data/shops.cjs');
const { prices } = require('../data/local-shop-items.json');
const dropTables = require('../data/drop-tables.json');
const shenbing = require('../data/shenbing.json');
const doll = require('../data/zhenqi-doll.json');
const { holy } = require('../data/mount-rules.json');
const party = require('../data/party-change.json');
const defs = new Map(inventory.itemDefinitions.map(d => [d.id, d]));

const NEEDED = {
  'Hổ Dực': [...shenbing.pieces.ids, ...Object.values(shenbing.ops).flatMap(op => op.cost.map(([id]) => id))],
  'Thần Long Phù': [shenbing.amulet.wash[0], shenbing.amulet.restore[0], shenbing.amulet.legend[0]],
  'Quán đỉnh': [doll.empty, doll.soul],
  'Thánh thú': holy.souls,
  'Ống Tiêu': [118101, 9389],
  'Chiến Hồn': Object.values(require('../data/chien-hon.json').use),
  'Hồn Hoàn': Object.values(require('../data/hon-hoan.json').materials),
  'Thiên Phú': Object.values(require('../data/thien-phu.json').use),
  'Đổi phái': [party.token, party.equip.material],
  'Hiệu ứng bay': [991817],
};
const sold = new Set([...shops.values()].flat());
const dropped = new Set(dropTables.boss.bonus.flatMap(pool => pool.items.map(it => it.id)));

for (const [system, ids] of Object.entries(NEEDED)) test(`${system}: every material is defined, sold and priced`, () => {
  for (const id of ids) {
    const d = defs.get(id);
    assert.ok(d?.name && d.kind && d.stack, `definition of ${id}`);
    if (sold.size) assert.ok(sold.has(id) && (d.buyPrice || prices[id]) > 0, `${id} ${d.name} in a shop`);
    if (id !== doll.empty) assert.ok(dropped.has(id), `${id} ${d.name} from a boss`);
  }
});

test('Boss drops are gated under the level of the bosses that spawn', () => {
  for (const it of dropTables.boss.bonus.slice(-2).flatMap(pool => pool.items)) { assert.ok(it.minLevel <= 40, it.name); assert.equal(defs.get(it.id)?.name, it.name); }
});

test('Lục Long and Kim Phụng Điêu are sold, and only the newer build sells the panels\' items', () => {
  for (const { piece } of require('../src/gameplay/luc-long.cjs').PIECES) if (sold.size) assert.ok(sold.has(piece) && prices[piece] > 0, `${piece}`);
  const old = JSON.parse(require('node:child_process').execFileSync(process.execPath, ['-e', "const s=require('./server/src/data/shops.cjs');console.log(JSON.stringify([...s.shops.values()].flat()))"], { env: { ...process.env, CLIENT_BUILD: '7c1bebf98598' }, cwd: require('node:path').join(__dirname, '../..'), maxBuffer: 1e8 }));
  const { newerShops } = require('../src/data/shops.cjs');
  assert.equal(old.some(id => newerShops[20002].includes(id)), false);
});
