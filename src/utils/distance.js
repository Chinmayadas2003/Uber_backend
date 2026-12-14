const { validateCoordinatePair } = require('./coordinates');

const haversineDistance = (lat1, lon1, lat2, lon2) => {
  const start = validateCoordinatePair({ latitude: lat1, longitude: lon1 }, 'start');
  const end = validateCoordinatePair({ latitude: lat2, longitude: lon2 }, 'end');
  const toRad = (value) => (value * Math.PI) / 180;

  const earthRadiusKm = 6371;
  const dLat = toRad(end.latitude - start.latitude);
  const dLon = toRad(end.longitude - start.longitude);
  const rawA =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(start.latitude)) * Math.cos(toRad(end.latitude)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const a = Math.min(1, Math.max(0, rawA));
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return earthRadiusKm * c;
};

module.exports = { haversineDistance };
