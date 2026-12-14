const test = require('node:test');
const assert = require('node:assert/strict');
const { createSocketAuth } = require('../src/utils/socketAuth');

async function authenticate(token, verify, findUser) {
  const socket = { handshake: { auth: { token } }, data: {} };
  let error;
  await createSocketAuth(verify, findUser)(socket, err => { error = err; });
  return { socket, error };
}
test('authorizes a verified driver and uses database identity', async () => {
  const { socket, error } = await authenticate('valid', () => ({ id: '123' }), async () => ({ _id: '123', role: 'driver' }));
  assert.equal(error, undefined);
  assert.equal(socket.data.driverId, '123');
});
test('rejects missing, invalid, deleted and non-driver identities', async () => {
  const verify = token => { if (token === 'bad') throw Error('bad'); return { id: '123' }; };
  for (const [token, user] of [[undefined, null], ['bad', null], ['valid', null], ['valid', { role: 'passenger' }]]) {
    const { error } = await authenticate(token, verify, async () => user);
    assert.equal(error.message, 'Unauthorized');
  }
});
