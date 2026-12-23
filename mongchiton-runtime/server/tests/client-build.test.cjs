// CLIENT_BUILD: one source of the client build id, the entry pages of a newer build, its own patch list, and
// the packet scanner. See docs/CLIENT-BUILDS.md.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { spawn, spawnSync } = require('node:child_process');
const { once } = require('node:events');
const fs = require('node:fs'), os = require('node:os'), path = require('node:path');
const clientBuild = require('../src/client-build.cjs');
const { PATCHES_BY_BUILD, count } = require('../src/client-patches.cjs');

const has = (m) => { try { require.resolve(m); return true; } catch { return false; } };
const NO_ACORN = has('acorn') ? false : 'acorn is not installed (npm ci installs the devDependencies)';
const OLD = '7c1bebf98598', NEW = '29ee050459b0', PORT = 43713;
const ROOT = path.join(__dirname, '../..');
const NO_NEW = clientBuild.isMirrored(NEW) ? false : `build ${NEW} is not mirrored`;
const pages = ['choi/index.html', 'index.html', 'auto/index.html'].map((p) => fs.readFileSync(path.join(ROOT, 'client/h5.mongchiton.vn', p), 'utf8'));

test('the pages of the base build are left alone; the newer build is the default', () => {
  assert.equal(clientBuild.BASE_BUILD, OLD);
  assert.equal(clientBuild.DEFAULT_BUILD, NEW);
  for (const text of pages) assert.equal(clientBuild.page(text, OLD), text);
  const listed = [...pages[0].match(/=\["src\/chunk-[^\]]+\]/)[0].matchAll(/src\/chunk-[^"]+/g)].map((m) => m[0]);
  assert.deepEqual([...clientBuild.preloadList(OLD)].sort(), listed.sort(), 'the derived list is the original one');
});

test('the pages of the newer build name only files it has', { skip: NO_NEW }, () => {
  for (const text of pages) assert.ok(!clientBuild.page(text, NEW).includes(OLD));
  const list = clientBuild.preloadList(NEW);
  assert.ok(list.length > 200);
  for (const f of list) assert.ok(fs.existsSync(path.join(clientBuild.CDN, clientBuild.dirOf(NEW), f)), f);
});

test('an unknown build stops the start with the mirrored ones named', () => {
  assert.throws(() => clientBuild.assertMirrored('aaaaaaaaaaaa'), (e) => e.message.includes(OLD) && e.message.includes('fetch-assets'));
  const r = spawnSync(process.execPath, ['server/index.cjs'], { cwd: ROOT, encoding: 'utf8', timeout: 20000, env: { ...process.env, CLIENT_BUILD: 'aaaaaaaaaaaa', PORT: String(PORT), MYSQL_URL: '', REDIS_URL: '' } });
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /CLIENT_BUILD="aaaaaaaaaaaa"/);
});

test('every patch finds its anchor once in the build it is for', () => {
  for (const [build, patches] of Object.entries(PATCHES_BY_BUILD)) {
    if (!clientBuild.isMirrored(build)) continue;
    const text = new Map();
    for (const p of patches) {
      assert.ok(p.file.startsWith(`v/${build}/`), p.id);
      const file = p.file.endsWith('.js') ? path.join(ROOT, 'client-readable', p.file) : path.join(clientBuild.CDN, p.file);
      if (!text.has(p.file)) text.set(p.file, fs.readFileSync(file, 'utf8'));
      const find = typeof p.find === 'string' ? p.find : p.find?.readable;
      if (find) assert.equal(count(text.get(p.file), find), 1, `${build} ${p.id}`);
    }
  }
});

test('the scanner tells answered packets from unanswered ones', { skip: NO_ACORN, timeout: 60000 }, () => {
  const r = spawnSync(process.execPath, ['server/scripts/scan-client-ops.cjs', '--build=' + OLD, '--json', '--all'], { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 26 });
  assert.equal(r.status, 0, r.stderr);
  const missing = new Set(JSON.parse(r.stdout).missing.map((m) => m.op));
  assert.ok(missing.has(8), 'GM has no handler');
  for (const op of [200, 301, 1342, 1980]) assert.ok(!missing.has(op), op + ' is answered');
});

test('a server on the newer build serves its pages and patched code', { skip: NO_NEW, timeout: 30000 }, async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'vlcm-build-'));
  const child = spawn(process.execPath, ['server/index.cjs'], { cwd: ROOT, stdio: 'ignore', env: { ...process.env, CLIENT_BUILD: NEW, PORT: String(PORT), STATE_FILE: path.join(dir, 'state.json'), CDN_MISS_LOG: '0', MYSQL_URL: '', REDIS_URL: '', OFFLINE: '1' } });
  try {
    const base = 'http://127.0.0.1:' + PORT, get = async (p) => { const r = await fetch(base + p); return { status: r.status, text: await r.text() }; };
    for (let i = 0; i < 100; i++) { try { await fetch(base + '/healthz'); break; } catch { await new Promise((r) => setTimeout(r, 100)); } }
    assert.equal(JSON.parse((await get('/vlcm.client.json')).text).version, NEW);
    const page = await get('/choi/');
    assert.equal(page.status, 200);
    assert.ok(!page.text.includes(OLD) && page.text.includes(NEW));
    const main = await get(`/cdn/v/${NEW}/src/main.js`);
    assert.equal(main.status, 200);
    assert.ok(main.text.includes('vlcmAutoQuestSwitch('), 'the auto quest switch is patched in');
  } finally {
    if (child.exitCode === null) { child.kill(); await once(child, 'exit'); }
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
