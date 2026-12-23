var x = Object.freeze({
    WHITE: "#ffffff",
    BLUE: "#1e90ff",
    BLUE50: "#87ceeb",
    BLUE20: "#b0e0e6",
    GREEN: "#00ff00",
    GREEN_STRONG: "#00c957",
    GOLD: "#ffd700",
    YELLOW: "#ffff00",
    ORANGE: "#ff9912",
    RED: "#ff0000",
    PURPLE: "#9933fa",
    HUISE: "#5c5c5c",
  }),
  E = 15,
  m = {
    "&lt;": "<",
    "&gt;": ">",
    "&amp;": "&",
    "&quot;": "\x22",
    "&apos;": "\x27",
    "&nbsp;": "\u00a0",
  };
function b(d) {
  return d.replace(/&(lt|gt|amp|quot|apos|nbsp);/g, (e) => m[e]);
}
function L(d, f) {
  let g = String(d);
  for (let h = 0; h < f.length; h++) g = g.replace("$" + h, () => String(f[h]));
  return g;
}
function S(d) {
  return String(d)
    .replace(/<>/g, "")
    .replace(/<\s*textformat\s*leading\s*=\s*['"]+[-\d]*['"]+\s*>/gi, "")
    .replace(/<\s*\/\s*textformat\s*>/gi, "");
}
function I(d, j = x.WHITE) {
  let k = String(d).replace(/<\s*\/?\s*[a-zA-Z][^<>]*$/, ""),
    q = [[]],
    v = [j],
    w = 0,
    y = 0,
    z = 0,
    A = (F) => {
      let G = b(F).split("\x0a");
      for (let H = 0; H < G.length; H++)
        if ((H > 0 && q.push([]), G[H] !== "")) {
          let J = { t: G[H], c: v[v.length - 1] };
          (y > 0 && (J.b = !0), z > 0 && (J.u = !0), q[q.length - 1].push(J));
        }
    },
    B = /<\s*(\/?)\s*([a-zA-Z]+)([^<>]*)>/g,
    C = 0,
    D;
  for (; (D = B.exec(k)) !== null;) {
    (D.index > C && A(k.slice(C, D.index)), (C = B.lastIndex));
    let F = D[1] === "/",
      G = D[2].toLowerCase();
    if (G === "br") q.push([]);
    else {
      if (G === "font") {
        if (F) v.length > 1 && v.pop();
        else {
          let H = /#([0-9a-fA-F]{6})/.exec(D[3]);
          v.push(H ? "#" + H[1].toLowerCase() : v[v.length - 1]);
        }
      } else {
        if (G === "textformat") {
          if (!F) {
            let J = /leading\s*=\s*['"]?\s*(-?\d+)/i.exec(D[3]);
            w = J ? Number(J[1]) : 0;
          }
        } else G === "b" ? (y += F ? -1 : 1) : G === "u" && (z += F ? -1 : 1);
      }
    }
  }
  return (C < k.length && A(k.slice(C)), { lines: q, leading: w });
}
function N(d, f, h, j = !1) {
  let k = E + (h === void 0 ? f.leading : h);
  d.textContent = "";
  for (let p of f.lines) {
    let q = document.createElement("div");
    ((q.className = "lan-line"),
      j ? (q.style.minHeight = k + "px") : (q.style.height = k + "px"),
      (q.style.lineHeight = k + "px"));
    for (let s of p) {
      let u = document.createElement("span");
      ((u.textContent = s.t),
        (u.style.color = s.c),
        s.b && (u.style.fontWeight = "bold"),
        s.u && (u.style.textDecoration = "underline"),
        q.appendChild(u));
    }
    d.appendChild(q);
  }
  return d;
}
export { x as a, E as b, L as c, S as d, I as e, N as f };
