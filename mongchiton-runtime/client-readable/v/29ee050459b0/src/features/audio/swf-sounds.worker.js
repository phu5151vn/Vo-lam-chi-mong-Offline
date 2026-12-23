import { a as c } from "../../chunk-PMZAV2I7.js";
import "../../chunk-5LYL4IQS.js";
import "../../chunk-WOT6VMZA.js";
self.addEventListener("message", async (d) => {
  let { url: g, buffer: h } = d.data;
  try {
    let i = h;
    if (!i) {
      let l = await fetch(g);
      if (!l.ok) throw new Error("HTTP " + l.status);
      i = await l.arrayBuffer();
    }
    let j = await c(i),
      k =
        j.body.byteOffset === 0 && j.body.byteLength === j.body.buffer.byteLength
          ? j.body.buffer
          : j.body.slice().buffer;
    self.postMessage(
      { ok: !0, version: j.version, buffer: k, sounds: j.sounds, otherSymbols: j.otherSymbols },
      [k],
    );
  } catch (m) {
    self.postMessage({ ok: !1, error: String(m?.message ?? m) });
  }
});
