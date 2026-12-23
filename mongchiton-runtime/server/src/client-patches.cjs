// Serve-time patches for the mirrored client. The files under client/ are never edited: the static
// handler in app.cjs passes each text response through apply() after the domain rewrite.
//
// Every patch is an exact-string replacement keyed by the file's path under the CDN root, and its
// `find` must occur exactly once in that file. If any patch of a file does not (another client
// build, a re-mirrored chunk), the whole file is served unpatched and a warning is logged once,
// rather than serving a half-patched chunk. CLIENT_PATCHES=0 turns the layer off.
//
// A patch sees the text actually served: by default the readable client (client-readable/, plain
// string literals, prettier-formatted), or the obfuscated mirror with CLIENT_READABLE=0, where strings
// sit in an encoded table and a patch has to replace the decoder call at the use site (`d(0x424)`).
// Give such a patch `variant: 'readable'` or `'original'`; a patch without one applies to both. The
// key is always the mirror path. docs/CLIENT-CHUNKS.md.
//
// The five patches that rewrote the quest-gate copy (Ám khí, Cung tên, the Ám khí inspect text, the
// Đan điền tab tooltip and its guide step) were removed when those systems went back to the original
// Trưởng Lão quests (508, 509, 510), so the client shows its own text again (docs/FEATURE-UNLOCKS.md).
//
// Full kungfu names (user decision, 2026-12-11): the Mộng Chí Tôn client abbreviates Độc Cô Cửu Kiếm
// and Giáng Long Thập Bát Chưởng as "Độc Cô 9 Kiếm" / "GL 18 Chưởng" on the Công pháp tab buttons, the
// GL18 panel title and the two lực chiến lines; its own tips and notices use the full names. The tab
// buttons are 80 px wide with nowrap, which is why the client shortened them, so kungfu.css lets a
// button wrap to two lines (one-line buttons keep their 20 px height). Readable form only for the JS:
// with CLIENT_READABLE=0 the encoded strings are left as they are.
//
// Tự làm nhiệm vụ (user request, 2026-12-22): a switch in the quest tracker for the client's own "Tự chơi"
// runner, which so far only the chat command /tuchoi reached. The added code is src/client/auto-quest.js,
// inserted before the runner; the other aq-* patches are the call sites. docs/AUTO-QUEST.md.
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const clientBuild = require('./client-build.cjs');
// Minified names and chunk names differ per build, so each build has its own list (docs/CLIENT-BUILDS.md).
const BUILD = 'v/7c1bebf98598/src/';
const MAIN = BUILD + 'main.js', AFK_PANEL = BUILD + 'm-treo-may-JO6HQT2V.js';
const AUTO_QUEST = fs.readFileSync(path.join(__dirname, 'client/auto-quest.js'), 'utf8');
const DUGU = 'Độc Cô Cửu Kiếm', GL18 = 'Giáng Long Thập Bát Chưởng';
// Each entry: { id, file: BUILD + '<chunk>.js', find: "<exact text>", replace: "<text>", variant? }.
const PATCHES_7C1B = Object.freeze([
  { id: 'kf-tab-dugu', file: BUILD + 'main.js', variant: 'readable',
    find: 'label: "Độc Cô 9 Kiếm",', replace: `label: "${DUGU}",` },
  { id: 'kf-tab-gl18', file: BUILD + 'main.js', variant: 'readable',
    find: 'label: "GL 18 Chưởng",', replace: `label: "${GL18}",` },
  { id: 'gl18-title', file: BUILD + 'chunk-TT4VHDC7.js', variant: 'readable',
    find: 'title: "GL 18 Chưởng",', replace: `title: "${GL18}",` },
  { id: 'power-gl18', file: BUILD + 'chunk-E7IVD3HZ.js', variant: 'readable',
    find: '"GL 18 Chưởng cộng:  "', replace: `"${GL18} cộng: "` },
  { id: 'power-dugu', file: BUILD + 'chunk-E7IVD3HZ.js', variant: 'readable',
    find: '"Độc Cô 9 Kiếm cộng: "', replace: `"${DUGU} cộng: "` },
  { id: 'kf-tab-wrap', file: 'v/7c1bebf98598/css/kungfu.css',
    find: '.kf-menu-btn{position:relative;isolation:isolate;width:80px;height:20px;padding:0;border:0;background:none;color:var(--c-blue50);text-align:center;line-height:19px;white-space:nowrap;cursor:pointer}',
    replace: '.kf-menu-btn{position:relative;isolation:isolate;width:80px;min-height:20px;height:auto;padding:3px 2px;border:0;background:none;color:var(--c-blue50);text-align:center;line-height:14px;white-space:normal;cursor:pointer}' },
  // The open Nhiệm Vụ Ngày / Tuần pop-up shows the new numbers after "dễ hơn" / "thưởng cao hơn".
  { id: 'loop-refresh', file: MAIN, variant: 'readable',
    find: 'ald.bad || (al6.loops.set(ale.id, ale), al5.refresh());',
    replace: `if (ald.bad) return;
      (al6.loops.set(ale.id, ale), al5.refresh());
      let alf = al6.infos.get(ale.id), alg = al6.tasks.get(ale.id);
      alc.isOpen && alc.taskId === ale.id && alf && alg && ale.active && alc.show(alf, alg, ale);` },
  // The runner's quests: chính tuyến as before, plus phụ tuyến.
  { id: 'aq-kinds', file: MAIN, variant: 'readable',
    find: 'var hp = Object.freeze([a4m]),', replace: 'var hp = Object.freeze([a4m, a4n]),' },
  { id: 'aq-runner', file: MAIN, variant: 'readable',
    find: 'function oK(al1, al2) {\n', replace: AUTO_QUEST + 'function oK(al1, al2) {\n' },
  { id: 'aq-create', file: MAIN, variant: 'readable',
    find: 'al1.ui.appendChild(al7));\n  function al8(alp) {\n    al6.status !== alp',
    replace: `al1.ui.appendChild(al7));
  let vlcmQuest = vlcmAutoQuest({
    bus: akC, socket: al5, game: al3, scene: al4, state: al6, skip: al6.skip,
    notice: (alp) => al9(alp), isMain: (alp) => hp.includes(alp),
  });
  akC.on("vlcm:autoquest", (alp) => alc(alp && alp.on ? !0 : !al6.on));
  function al8(alp) {
    al6.status !== alp` },
  { id: 'aq-died', file: MAIN, variant: 'readable',
    find: '    al6.diedAt = 0;\n    let alr = ala();', replace: '    al6.diedAt > 0 && vlcmQuest.died();\n    al6.diedAt = 0;\n    let alr = ala();' },
  { id: 'aq-pick', file: MAIN, variant: 'readable',
    find: '? H_(alr.store.list(), alb(), (alx) => al6.skip.has(alx), al6.kinds)',
    replace: '? al6.kinds === hp\n          ? vlcmQuest.pick(alr.store.list(), alb(), alp) || { kind: "grind" }\n          : H_(alr.store.list(), alb(), (alx) => al6.skip.has(alx), al6.kinds)' },
  { id: 'aq-run', file: MAIN, variant: 'readable',
    find: '      als.kind === "npc"\n        ? alh(als, alp)', replace: '      als.kind === "vlcm"\n        ? vlcmQuest.run(als, alp, al8)\n        : als.kind === "npc"\n        ? alh(als, alp)' },
  // The mobile "Tự chơi" button and the Treo máy panel share the daily/weekly runner (cK); "chinh" hands over
  // to the runner above. The button did nothing until a kind was ticked in the panel: now it starts this one.
  { id: 'aq-choose', file: MAIN, variant: 'readable',
    find: 'let alq = $k[alp] ? alp : "";', replace: 'let alq = $k[alp] || alp === "chinh" ? alp : "";' },
  { id: 'aq-button', file: MAIN, variant: 'readable',
    find: '    if (!$k[al5.chon]) {\n      al6(Yat);',
    replace: `    if (al2.selfPlay && al2.selfPlay.state.on && alp !== !0) {
      al2.selfPlay.off();
      return;
    }
    if (al5.chon === "chinh" || (!al5.chon && alp !== !0)) {
      akC.emit("vlcm:autoquest", { on: !0 });
      return;
    }
    if (!$k[al5.chon]) {
      al6(Yat);` },
  { id: 'aq-button-state', file: MAIN, variant: 'readable',
    find: 'akC.emit("auto:selfplay", { on: alp }));', replace: 'akC.emit("auto:selfplay", { on: alp }),\n        akC.emit("tuchoi:state", { on: alp }));' },
  { id: 'aq-stop', file: MAIN, variant: 'readable',
    find: 'dungTay: () => al5.on && alg(),', replace: 'dungTay: () => (al5.on ? alg() : al2.selfPlay && al2.selfPlay.state.on && al2.selfPlay.off()),' },
  // Stopping auto-battle by hand while it fights for a quest stops the runner, or it would start again at once.
  { id: 'aq-afk', file: MAIN, variant: 'readable',
    find: '(!al5.isStart && alB.tuLamNv && alB.tuLamNv.dungTay(), alg(!al5.isStart));',
    replace: `if (al5.isStart && alB.selfPlay && alB.selfPlay.state.on) {
        alB.selfPlay.off();
        return;
      }
      (!al5.isStart && alB.tuLamNv && alB.tuLamNv.dungTay(), alg(!al5.isStart));` },
  { id: 'aq-switch', file: MAIN, variant: 'readable',
    find: 'this.box.append(al4, this.bgEl, this.bodyEl),', replace: 'this.box.append(al4, vlcmAutoQuestSwitch(akC), this.bgEl, this.bodyEl),' },
  { id: 'aq-panel', file: AFK_PANEL, variant: 'readable',
    find: '["", "Làm nhiệm vụ chính tuyến & phụ tuyến"],', replace: '["chinh", "Làm nhiệm vụ chính tuyến & phụ tuyến"],' },
  { id: 'aq-panel-state', file: AFK_PANEL, variant: 'readable',
    find: 'aB().chon === ["ngay", "tuan"][aH]', replace: 'aB().chon === ["ngay", "tuan", "chinh"][aH]' },
  { id: 'aq-css', file: 'v/7c1bebf98598/css/npc.css',
    find: '.tt-bg{position:absolute;left:0;top:40px;',
    replace: '.tt-auto{position:relative;z-index:1;display:flex;align-items:center;justify-content:space-between;width:183px;height:20px;padding:0 6px;border:0;background:#00000080;color:#f5d680;font:inherit;line-height:20px;text-shadow:inherit;cursor:pointer}'
      + '.tt-auto:hover{color:#fff}.tt-auto:focus-visible{outline:1px solid #f5d680;outline-offset:-1px}'
      + '.tt-auto-sw{position:relative;flex:none;width:26px;height:12px;border:1px solid #6b7a5a;border-radius:7px;background:#1c2620}'
      + '.tt-auto-sw:after{content:"";position:absolute;left:1px;top:1px;width:8px;height:8px;border-radius:50%;background:#9aa58c}'
      + '.tt-auto.is-on{color:#0f0}.tt-auto.is-on .tt-auto-sw{border-color:#4fae3a;background:#2c6a1f}.tt-auto.is-on .tt-auto-sw:after{left:15px;background:#d9ffc9}'
      + '.mkh-nvu-the .tt-auto{width:280px;height:34px;padding:0 10px;font:500 17px/34px var(--mk-font)}'
      + '.mkh-nvu-the .tt-auto-sw{width:44px;height:22px;border-radius:12px}.mkh-nvu-the .tt-auto-sw:after{width:16px;height:16px;top:2px;left:2px}.mkh-nvu-the .tt-auto.is-on .tt-auto-sw:after{left:24px}'
      + '.tt-bg{position:absolute;left:0;top:60px;' },
]);

// Build 29ee050459b0: the runner moved out of main.js into its own chunk, the rest is the same code under
// other names. The runner half of auto-quest.js goes there, the switch half into main.js.
const NEXT = 'v/29ee050459b0/src/', NEXT_MAIN = NEXT + 'main.js', NEXT_RUNNER = NEXT + 'chunk-L4XSFHJS.js';
const NEXT_AFK_PANEL = NEXT + 'm-treo-may-G5W6Y44I.js';
const SWITCH_AT = AUTO_QUEST.indexOf("// The switch under the quest tracker's title");
if (SWITCH_AT < 0) throw Error('client/auto-quest.js: the switch half was not found');
const old = (id) => PATCHES_7C1B.find((p) => p.id === id);
const moved = (id, file) => ({ ...old(id), file });
const PATCHES_29EE = Object.freeze([
  // The Ngũ Hành ring buttons are the only art with an absolute /art/ address; everything is served under /cdn/.
  { id: 'ngu-hanh-art', file: NEXT + 'chunk-U43WLN4G.js', variant: 'readable',
    find: '"--nh-img",\n          \'url("/art/', replace: '"--nh-img",\n          \'url("/cdn/art/' },
  { id: 'ngu-hanh-art-over', file: NEXT + 'chunk-U43WLN4G.js', variant: 'readable',
    find: '"--nh-over",\n            \'url("/art/', replace: '"--nh-over",\n            \'url("/cdn/art/' },
  // The open Nhiệm Vụ Ngày / Tuần pop-up shows the new numbers after "dễ hơn" / "thưởng cao hơn".
  { id: 'loop-refresh', file: NEXT_MAIN, variant: 'readable',
    find: 'asm.bad || (asf.loops.set(asn.id, asn), ase.refresh());',
    replace: `if (asm.bad) return;
      (asf.loops.set(asn.id, asn), ase.refresh());
      let aso = asf.infos.get(asn.id), asp = asf.tasks.get(asn.id);
      asl.isOpen && asl.taskId === asn.id && aso && asp && asn.active && asl.show(aso, asp, asn);` },
  moved('kf-tab-dugu', NEXT_MAIN),
  moved('kf-tab-gl18', NEXT_MAIN),
  moved('gl18-title', NEXT + 'chunk-IIAFS7UF.js'),
  moved('power-gl18', NEXT + 'chunk-OIG7TE4W.js'),
  moved('power-dugu', NEXT + 'chunk-OIG7TE4W.js'),
  moved('kf-tab-wrap', 'v/29ee050459b0/css/kungfu.css'),
  // 2 = phụ tuyến; this chunk imports only the main-quest constant (m).
  { id: 'aq-kinds', file: NEXT_RUNNER, variant: 'readable',
    find: 'var tt = Object.freeze([m]),', replace: 'var tt = Object.freeze([m, 2]),' },
  { id: 'aq-runner', file: NEXT_RUNNER, variant: 'readable',
    find: 'function Nn(X, a0) {\n', replace: AUTO_QUEST.slice(0, SWITCH_AT) + 'function Nn(X, a0) {\n' },
  { id: 'aq-create', file: NEXT_RUNNER, variant: 'readable',
    find: 'X.ui.appendChild(a5));\n  function a6(ao) {\n    a4.status !== ao',
    replace: `X.ui.appendChild(a5));
  let vlcmQuest = vlcmAutoQuest({
    bus: y, socket: a3, game: a1, scene: a2, state: a4, skip: a4.skip,
    notice: (ao) => a7(ao), isMain: (ao) => tt.includes(ao),
  });
  y.on("vlcm:autoquest", (ao) => aa(ao && ao.on ? !0 : !a4.on));
  function a6(ao) {
    a4.status !== ao` },
  { id: 'aq-died', file: NEXT_RUNNER, variant: 'readable',
    find: '    a4.diedAt = 0;\n    let aq = a8();', replace: '    a4.diedAt > 0 && vlcmQuest.died();\n    a4.diedAt = 0;\n    let aq = a8();' },
  { id: 'aq-pick', file: NEXT_RUNNER, variant: 'readable',
    find: '? Kt(aq.store.list(), a9(), (aw) => a4.skip.has(aw), a4.kinds)',
    replace: '? a4.kinds === tt\n        ? vlcmQuest.pick(aq.store.list(), a9(), ao) || { kind: "grind" }\n        : Kt(aq.store.list(), a9(), (aw) => a4.skip.has(aw), a4.kinds)' },
  { id: 'aq-run', file: NEXT_RUNNER, variant: 'readable',
    find: '      ar.kind === "npc"\n        ? af(ar, ao)', replace: '      ar.kind === "vlcm"\n        ? vlcmQuest.run(ar, ao, a6)\n        : ar.kind === "npc"\n        ? af(ar, ao)' },
  { id: 'aq-choose', file: NEXT_RUNNER, variant: 'readable',
    find: 'let aq = v[ap] ? ap : "";', replace: 'let aq = v[ap] || ap === "chinh" ? ap : "";' },
  { id: 'aq-button', file: NEXT_RUNNER, variant: 'readable',
    find: '    if (!v[a3.chon]) {\n      a4(Wt);',
    replace: `    if (a0.selfPlay && a0.selfPlay.state.on && ap !== !0) {
      a0.selfPlay.off();
      return;
    }
    if (a3.chon === "chinh" || (!a3.chon && ap !== !0)) {
      y.emit("vlcm:autoquest", { on: !0 });
      return;
    }
    if (!v[a3.chon]) {
      a4(Wt);` },
  { id: 'aq-button-state', file: NEXT_RUNNER, variant: 'readable',
    find: 'y.emit("auto:selfplay", { on: ao }));', replace: 'y.emit("auto:selfplay", { on: ao }),\n        y.emit("tuchoi:state", { on: ao }));' },
  { id: 'aq-stop', file: NEXT_RUNNER, variant: 'readable',
    find: 'dungTay: () => a3.on && ae(),', replace: 'dungTay: () => (a3.on ? ae() : a0.selfPlay && a0.selfPlay.state.on && a0.selfPlay.off()),' },
  { id: 'aq-afk', file: NEXT_MAIN, variant: 'readable',
    find: '(!ase.isStart && asK.tuLamNv && asK.tuLamNv.dungTay(), asp(!ase.isStart));',
    replace: `if (ase.isStart && asK.selfPlay && asK.selfPlay.state.on) {
        asK.selfPlay.off();
        return;
      }
      (!ase.isStart && asK.tuLamNv && asK.tuLamNv.dungTay(), asp(!ase.isStart));` },
  { id: 'aq-switch-code', file: NEXT_MAIN, variant: 'readable',
    find: 'anV({\n  name: "auto",\n', replace: AUTO_QUEST.slice(SWITCH_AT) + 'anV({\n  name: "auto",\n' },
  { id: 'aq-switch', file: NEXT_MAIN, variant: 'readable',
    find: 'this.box.append(asd, this.bgEl, this.bodyEl),', replace: 'this.box.append(asd, vlcmAutoQuestSwitch(arL), this.bgEl, this.bodyEl),' },
  // Bát Cốt Đơn opens the Bát Quái Chưởng page, as the other pages' materials open theirs.
  { id: 'kf-open-bq', file: NEXT_MAIN, variant: 'readable',
    find: '2061: ["kungfu:open", { manual: "ck" }],', replace: '2061: ["kungfu:open", { manual: "ck" }], 1315: ["kungfu:open", { manual: "bq" }],' },
  // The panel looks its ticks up by key now, so aq-panel-state is not needed.
  moved('aq-panel', NEXT_AFK_PANEL),
  moved('aq-css', 'v/29ee050459b0/css/npc.css'),
]);
const PATCHES_BY_BUILD = Object.freeze({ '7c1bebf98598': PATCHES_7C1B, '29ee050459b0': PATCHES_29EE });
const PATCHES = PATCHES_BY_BUILD[clientBuild.BUILD] || Object.freeze([]);

function count(text, find) {
  let n = 0;
  for (let i = text.indexOf(find); i >= 0; i = text.indexOf(find, i + find.length)) n++;
  return n;
}

function createPatcher({ enabled = process.env.CLIENT_PATCHES !== '0', patches = PATCHES, warn = console.warn } = {}) {
  const byFile = new Map();
  for (const p of patches) {
    if (!p.find || p.find === p.replace) throw Error('client patch ' + p.id + ': empty or no-op');
    if (p.variant && p.variant !== 'readable' && p.variant !== 'original') throw Error('client patch ' + p.id + ': unknown variant ' + p.variant);
    if (!byFile.has(p.file)) byFile.set(p.file, []);
    byFile.get(p.file).push(p);
  }
  const warned = new Set();
  // file -> {key, text, etag}: the last result, so a 1.9 MB main.js is patched once per content.
  const cache = new Map();

  // Returns { text, applied: [ids], etag } where etag is set only when the file was patched.
  // `variant` ('readable' | 'original') selects the patches written for that form of the file.
  function apply(file, text, variant) {
    const all = enabled ? byFile.get(file) : undefined;
    const list = all && variant ? all.filter((p) => !p.variant || p.variant === variant) : all;
    if (!list || !list.length) return { text, applied: [], etag: null };
    const key = crypto.createHash('sha1').update(text).digest('hex');
    const hit = cache.get(file);
    if (hit && hit.key === key) return hit.result;
    const bad = list.filter((p) => count(text, p.find) !== 1);
    let result;
    if (bad.length) {
      if (!warned.has(file + key)) {
        warned.add(file + key);
        warn(
          `[client-patches] ${file}: ${bad.map((p) => `${p.id} (khớp ${count(text, p.find)} lần, cần đúng 1)`).join(', ')}` +
            ' — phục vụ file gốc không vá. Bản client khác build ${clientBuild.BUILD}? Cập nhật server/src/client-patches.cjs.',
        );
      }
      result = { text, applied: [], etag: null };
    } else {
      let out = text;
      for (const p of list) out = out.replace(p.find, () => p.replace);
      const etag = '"vlcm-' + crypto.createHash('sha1').update(out).digest('hex').slice(0, 20) + '"';
      result = { text: out, applied: list.map((p) => p.id), etag };
    }
    cache.set(file, { key, result });
    return result;
  }
  return { apply, enabled, files: [...byFile.keys()] };
}

module.exports = { createPatcher, PATCHES, PATCHES_BY_BUILD, count };
