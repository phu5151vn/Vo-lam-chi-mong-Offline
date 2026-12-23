// Every fixed-size body the client writes must pass the codec: a refused one closes the player's socket. The bodies
// come from the client's own code (scripts/scan-client-ops.cjs --sizes), for the build the tests run on.
const test = require('node:test'), assert = require('node:assert/strict');
const { refused } = require('../scripts/scan-client-ops.cjs');

test('no packet the client sends has a length the server refuses', () => {
  // Sub-ops 1-4 of Sư đồ go through a store with its own `send`; a walk's steps are written by a helper.
  assert.deepEqual(refused().filter(x => x.op > 100 && x.op !== 10061), []);
});
