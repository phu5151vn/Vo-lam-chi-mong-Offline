var g = [9, 10, 11, 12, 13, 14, 15, 16, 18, 20, 24, 36],
  b = new Set(["left", "center", "right"]),
  p = { lt: "<", gt: ">", amp: "&", quot: "\x22", apos: "\x27", nbsp: "\u00a0" };
function d(e) {
  return e.replace(/&(#x[0-9a-f]+|#[0-9]+|[a-z]+);/gi, (f, i) => {
    let j = i.toLowerCase();
    if (j[0] === "#") {
      let k = j[1] === "x" ? parseInt(j.slice(2), 16) : parseInt(j.slice(1), 10);
      return Number.isFinite(k) && k > 0 && k <= 1114111 ? String.fromCodePoint(k) : "";
    }
    return Object.prototype.hasOwnProperty.call(p, j) ? p[j] : f;
  });
}
function h(e) {
  let f = {};
  for (let i of e.matchAll(/([a-zA-Z]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g))
    f[i[1].toLowerCase()] = i[2] !== void 0 ? i[2] : i[3];
  return f;
}
function x(e) {
  let f = g[0];
  for (let i of g) i <= e && (f = i);
  return f;
}
function y(j) {
  let k = [],
    l = null,
    q = [
      {
        tag: "",
        style: { color: "", sizeClass: 0, sans: !1, bold: !1, italic: !1, underline: !1 },
      },
    ],
    v = () => q[q.length - 1].style,
    w = (F) => {
      ((l = { align: b.has(F) ? F : "left", runs: [] }), k.push(l));
    },
    B = () => {
      l = null;
    },
    D = /<(\/?)([a-zA-Z][a-zA-Z0-9]*)([^>]*)>|([^<]+)|</g,
    E;
  for (; (E = D.exec(String(j || ""))) !== null;) {
    if (E[4] !== void 0) {
      let I = d(E[4]);
      if (I === "") continue;
      (l || w("left"), l.runs.push({ text: I, ...v() }));
      continue;
    }
    if (E[2] === void 0) continue;
    let F = E[2].toLowerCase(),
      G = E[1] === "/";
    if (F === "p") {
      G ? B() : w(String(h(E[3]).align || "left").toLowerCase());
      continue;
    }
    if (F === "br") {
      let J = l ? l.align : "left";
      (l || w(J), w(J));
      continue;
    }
    if (F !== "font" && F !== "b" && F !== "i" && F !== "u") continue;
    if (G) {
      for (let K = q.length - 1; K > 0; K--)
        if (q[K].tag === F) {
          q.length = K;
          break;
        }
      continue;
    }
    let H = { ...v() };
    if (F === "b") H.bold = !0;
    else {
      if (F === "i") H.italic = !0;
      else {
        if (F === "u") H.underline = !0;
        else {
          let L = h(E[3]);
          (typeof L.color == "string" &&
            /^#[0-9a-fA-F]{6}$/.test(L.color) &&
            (H.color = L.color.toLowerCase()),
            typeof L.size == "string" &&
              /^[0-9]{1,3}$/.test(L.size) &&
              (H.sizeClass = x(Number(L.size))),
            typeof L.face == "string" && (H.sans = /^(arial|arialmt|_sans)$/i.test(L.face.trim())));
        }
      }
    }
    q.push({ tag: F, style: H });
  }
  return k;
}
function S(e, f) {
  e.textContent = "";
  for (let i of y(f)) {
    let j = document.createElement("div");
    ((j.className = "fh-line"), i.align !== "left" && (j.style.textAlign = i.align));
    for (let k of i.runs) {
      let m = document.createElement("span"),
        q = [];
      (k.sizeClass > 0 && q.push("t-" + k.sizeClass),
        k.sans && q.push("t-sans"),
        k.bold && q.push("t-bold"),
        q.length > 0 && (m.className = q.join("\x20")),
        k.color && (m.style.color = k.color),
        k.italic && (m.style.fontStyle = "italic"),
        k.underline && (m.style.textDecoration = "underline"),
        (m.textContent = k.text),
        j.append(m));
    }
    e.append(j);
  }
  return e;
}
function z(e) {
  return d(String(e || "").replace(/<[^>]*>/g, ""));
}
function N(e) {
  let f = /COLOR="#([0-9a-fA-F]{6})"/i.exec(String(e || ""));
  return f ? "#" + f[1].toLowerCase() : "#ffffff";
}
var A = Object.freeze({
  限时大奖兑换: "Thời hạn đổi thưởng",
  武功升级丹: "Võ Công Nâng Cấp Đan",
  确定: "Đồng ý",
  取消: "Hủy",
  当前层数: "Cấp hiện tại",
  "Gift_HuodongMediator#领取成功": "Nhận thành công",
  "WugongShengjiDanpanel#武功升级丹可以用来提":
    "<font color='$0'>Võ Công Nâng Cấp Đan: </font><font color='$1'>Đạo cụ quý dùng tăng cấp võ công, mỗi hạt Đan sẽ tăng một bậc cho bất cứ võ công nào, không cần tiêu hao Chân Khí và đồng,</font><font color='$2'>Võ Công Nâng Cấp Đan chỉ dành cho người chơi t",
  "WugongShengjiDanpanel#请在本处选择一种武功": "Hãy chọn một loại Võ công<br>tại đây",
});
export { d as a, S as b, z as c, N as d, A as e };
