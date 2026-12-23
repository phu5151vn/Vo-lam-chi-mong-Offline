// Which mirrored client build this server hands out. CLIENT_BUILD=<id> selects one. docs/CLIENT-BUILDS.md.
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '../..');
const CDN = path.join(ROOT, 'client/cdn-mct.tepaylink.vn/h5');
// The first mirrored build: the entry pages, the patches' paths and the unsuffixed data folders are its own.
const BASE_BUILD = '7c1bebf98598';
const DEFAULT_BUILD = '29ee050459b0';
const BUILD = (process.env.CLIENT_BUILD || '').trim() || DEFAULT_BUILD;
// The mirror and readable-copy path of the build under the CDN root, with a trailing slash.
const dirOf = (build = BUILD) => `v/${build}/`;
const isMirrored = (build, cdn = CDN) => /^[0-9a-f]{12}$/.test(build) && fs.existsSync(path.join(cdn, dirOf(build), 'src/main.js'));
function mirrored(cdn = CDN) {
  const dir = path.join(cdn, 'v');
  return fs.existsSync(dir) ? fs.readdirSync(dir).filter((b) => isMirrored(b, cdn)).sort() : [];
}
function assertMirrored(build = BUILD, cdn = CDN) {
  if (isMirrored(build, cdn)) return build;
  throw Error(`CLIENT_BUILD="${build}" chưa có trong client/cdn-mct.tepaylink.vn/h5/v (đang có: ${mirrored(cdn).join(', ') || 'không có bản nào'}). ` +
    `Tải bản đó bằng: CLIENT_BUILD=${build} node server/scripts/fetch-assets.cjs --bootstrap --only=code,data`);
}

// The chunks src/main.js imports statically, depth first: what the page's boot script preloads.
function preloadList(build = BUILD, cdn = CDN) {
  const root = path.join(cdn, dirOf(build)), seen = new Set(), list = [];
  (function visit(rel) {
    if (seen.has(rel)) return;
    seen.add(rel);
    const text = fs.readFileSync(path.join(root, rel), 'utf8');
    for (const m of text.matchAll(/(?:^|[;}\s])(?:import|export)(?:[\w$\s{},*]*?from)?\s*["'](\.{1,2}\/[^"']+\.js)["']/g))
      visit(path.posix.join(path.posix.dirname(rel), m[1]));
    list.push(rel);
  })('src/main.js');
  return list.slice(0, -1); // main.js itself is the page's module script
}

// The entry pages under client/h5.mongchiton.vn are those of the base build. For another build the id is
// replaced and the preload list (`j=["src/chunk-…",…]` in choi/index.html) is rebuilt from the mirrored files.
const PRELOAD = /=\[("src\/chunk-[\w-]+\.js"(?:,"src\/chunk-[\w-]+\.js")*)\]/;
function page(text, build = BUILD, cdn = CDN) {
  if (build === BASE_BUILD) return text;
  return text.replaceAll(BASE_BUILD, build).replace(PRELOAD, () => '=' + JSON.stringify(preloadList(build, cdn)));
}

// The panels of 29ee050459b0 exist: features the base build has no window for may be shown.
const NEWER = BUILD !== BASE_BUILD;

module.exports = { BUILD, BASE_BUILD, DEFAULT_BUILD, NEWER, CDN, dirOf, isMirrored, mirrored, assertMirrored, preloadList, page, PRELOAD };
