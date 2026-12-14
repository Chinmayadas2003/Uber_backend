const test = require('node:test');
const assert = require('node:assert/strict');
const { validateCoordinatePair } = require('../src/utils/coordinates');
const { bookingFilterForUser } = require('../src/utils/bookingFilters');
const { haversineDistance } = require('../src/utils/distance');

test('accepts valid WGS84 coordinate pairs, including boundary values', () => {
  assert.deepEqual(validateCoordinatePair({ latitude: 90, longitude: 180 }), {
    latitude: 90,
    longitude: 180
  });
  assert.deepEqual(validateCoordinatePair({ latitude: -90, longitude: -180 }), {
    latitude: -90,
    longitude: -180
  });
});

test('rejects missing, non-finite, non-numeric, and out-of-range coordinates', () => {
  assert.throws(() => validateCoordinatePair(null), TypeError);
  assert.throws(() => validateCoordinatePair({ latitude: '51.5', longitude: 0 }), TypeError);
  assert.throws(() => validateCoordinatePair({ latitude: Infinity, longitude: 0 }), TypeError);
  assert.throws(() => validateCoordinatePair({ latitude: 91, longitude: 0 }), RangeError);
  assert.throws(() => validateCoordinatePair({ latitude: 0, longitude: -181 }), RangeError);
});

test('computes Haversine distances for identical and nearby points', () => {
  assert.equal(haversineDistance(0, 0, 0, 0), 0);
  assert.ok(Math.abs(haversineDistance(0, 0, 1, 0) - 111.195) < 0.01);
  assert.equal(haversineDistance(0, 0, 1, 0), haversineDistance(1, 0, 0, 0));
});

test('builds booking filters for drivers and passengers, and rejects unsupported roles', () => {
  assert.deepEqual(bookingFilterForUser('passenger-1', 'passenger'), { passenger: 'passenger-1' });
  assert.deepEqual(bookingFilterForUser('driver-1', 'driver'), { driver: 'driver-1' });
  assert.throws(() => bookingFilterForUser('user-1', 'admin'), /Invalid role/);
});
