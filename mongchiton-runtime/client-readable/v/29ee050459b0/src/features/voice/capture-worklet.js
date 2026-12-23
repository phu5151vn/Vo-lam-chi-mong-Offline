var h = class extends AudioWorkletProcessor {
  constructor() {
    (super(),
      (this.buf = new Float32Array(2048)),
      (this.n = 0),
      (this.on = !0),
      (this.port.onmessage = (c) => {
        c.data === "stop" && (this.flush(), (this.on = !1));
      }));
  }
  ["flush"]() {
    if (this.n > 0) {
      let c = this.buf.slice(0, this.n);
      (this.port.postMessage(c, [c.buffer]), (this.n = 0));
    }
  }
  ["process"](c) {
    let d = c[0] && c[0][0];
    if (d && this.on) {
      for (let e = 0; e < d.length; e++)
        ((this.buf[this.n++] = d[e]), this.n === this.buf.length && this.flush());
    }
    return this.on;
  }
};
registerProcessor("vlcm-voice-capture", h);
