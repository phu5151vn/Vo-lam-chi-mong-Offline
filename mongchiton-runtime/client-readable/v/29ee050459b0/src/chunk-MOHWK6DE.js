import { a as h } from "./chunk-M7UMLH45.js";
import { a as i, b as j } from "./chunk-XJZTMF5B.js";
import { a as k, b as m, i as n, s as o } from "./chunk-ENOQP7AN.js";
function _(q, r, s) {
  return ((q.style.left = r + "px"), (q.style.top = s + "px"), q);
}
function C(q) {
  return String(q || "")
    .split(/<br\s*\/?>|\\n|\r?\n/i)
    .map((r) => r.replace(/<[^>]*>/g, ""));
}
function I(q, ...r) {
  let s = String(q || "");
  return (
    r.forEach((x, z) => {
      s = s.split("$" + z).join(String(x));
    }),
    s
  );
}
function w(q, r) {
  let s = i("div", "fe-text " + q);
  for (let x of r) {
    let z = i("div", "fe-line");
    ((z.textContent = x), s.append(z));
  }
  return s;
}
function b(q, r) {
  for (let s of q.querySelectorAll("*")) {
    if (s.children.length) continue;
    let x = s.dataset.fe0 ?? (/tiệc cưới/i.test(s.textContent) ? s.textContent : null);
    x !== null &&
      ((s.dataset.fe0 = x),
      (s.textContent = r ? x.replace(/tiệc cưới/gi, "Tiệc Chiến Thắng") : x),
      s.dataset.t !== void 0 && (s.dataset.t = s.textContent));
  }
}
function y(q, r, s, x) {
  return _(i("div", "fe-text " + q, r), s, x);
}
function S(q, r) {
  let s = null;
  (r.addEventListener("pointerdown", (x) => {
    if (x.button !== 0 || x.target.tagName === "BUTTON") return;
    let z = q.getBoundingClientRect();
    s = { dx: x.clientX - z.left, dy: x.clientY - z.top };
  }),
    window.addEventListener("pointermove", (x) => {
      s &&
        ((q.style.transform = m(k(q))),
        (q.style.left = Math.max(0, Math.min(x.clientX - s.dx, window.innerWidth - 60)) + "px"),
        (q.style.top = Math.max(0, Math.min(x.clientY - s.dy, window.innerHeight - 30)) + "px"));
    }),
    window.addEventListener("pointerup", () => {
      s = null;
    }));
}
function O(q, z, A, D) {
  let E = i("div", "fe-win fe-win-" + z + " hidden " + A),
    G = i("div", "fe-titlebar"),
    H = {
      win: E,
      body: i("div", "fe-body"),
      onOpen: null,
      isOpen: () => !E.classList.contains("hidden"),
      open() {
        (H.isOpen() || (E.classList.remove("hidden"), H.onOpen && H.onOpen()), n(E));
      },
      close() {
        E.classList.add("hidden");
      },
      toggle() {
        H.isOpen() && !o(E) ? H.close() : H.open();
      },
    },
    J = j("fe-close", "", () => H.close());
  return (
    G.append(i("span", "fe-title", D), J),
    E.append(G, H.body),
    S(E, G),
    q.append(E),
    h(E),
    H
  );
}
function F(q) {
  let r = new Date(q),
    s = r.getMinutes() < 10 ? "0" + r.getMinutes() : String(r.getMinutes());
  return r.getDate() + "-" + (r.getMonth() + 1) + "\x20\x20" + r.getHours() + ":" + s;
}
function v(q) {
  let r = {
    name: q.str(),
    count: q.i32(),
    sum: q.f64(),
    mine: q.f64(),
    page: q.u8(),
    pages: q.u8(),
    rows: [],
  };
  for (let s = q.u8(); s > 0 && !q.bad; s--)
    r.rows.push({
      id: q.i32(),
      name: q.str(),
      level: q.u16(),
      online: q.u8() === 1,
      copper: q.f64(),
    });
  return r;
}
function N(q) {
  return {
    feastId: q.i32(),
    type: q.u8(),
    tableId: q.i32(),
    name: q.str(),
    gave: q.u8() === 1,
    sceneId: q.i32(),
    x: q.i16(),
    y: q.i16(),
    dis: q.i16(),
    left: q.i32(),
    exp: q.f64(),
    zhenqi: q.i32(),
    gifts: q.i32(),
    minCopper: q.i32(),
    sys: q.u8() === 1,
  };
}
function B(q) {
  let r = { page: q.u8(), pages: q.u8(), rows: [] };
  for (let s = q.u8(); s > 0 && !q.bad; s--)
    r.rows.push({
      id: q.i32(),
      type: q.u8(),
      start: q.f64(),
      state: q.u8(),
      groom: q.str(),
      bride: q.str(),
      channel: q.u8(),
    });
  return r;
}
export { _ as a, C as b, I as c, w as d, b as e, y as f, O as g, F as h, v as i, N as j, B as k };
