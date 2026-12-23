import { m as d, n as e } from "./chunk-KSZHFDRR.js";
import "./chunk-6KYLOUH7.js";
import "./chunk-6XJ2E2W6.js";
import "./chunk-HROAJWRT.js";
import "./chunk-UHNAHVYH.js";
import "./chunk-KWP3NJEU.js";
import "./chunk-PI46AC43.js";
import "./chunk-77CHULEZ.js";
import "./chunk-NOBUJN2N.js";
import "./chunk-XED3VBF3.js";
import "./chunk-OHRQIGPL.js";
import "./chunk-R5MHLD4X.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
function a(f) {
  let { bus: g } = f;
  e({
    key: "m-tro-chien",
    order: 999,
    className: "ev-m-tro-chien",
    label: "Trợ Chiến",
    cross: !0,
    onClick: () => d("trochien"),
  }).show(!0);
  let h = (i) => {
    document.documentElement.classList.toggle("mkh-co-thu", !!i && i.unread > 0);
  };
  (g.on("mail:counts", h), h(f.game && f.game.mail && f.game.mail.counts()));
}
export { a as dung };
