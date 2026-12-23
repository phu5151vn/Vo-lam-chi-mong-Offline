// A big-endian packet body reader for the tests, the shape of the client's own; end() fails on bytes left over.
const assert = require('node:assert/strict');
function reader(b) {
  let at = 0; const step = n => (at += n) - n;
  const q = { u8: () => b.readUInt8(step(1)), u16: () => b.readUInt16BE(step(2)), i16: () => b.readInt16BE(step(2)), i32: () => b.readInt32BE(step(4)),
    i64: () => Number(b.readBigInt64BE(step(8))), f64: () => b.readDoubleBE(step(8)), str: () => { const n = q.u16(); return b.toString('utf8', step(n), at); },
    left: () => b.length - at, end: () => assert.equal(at, b.length, 'the whole body is read') };
  return q;
}
module.exports = { reader };
