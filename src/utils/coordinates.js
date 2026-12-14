const validateCoordinatePair = (point, label = 'coordinates') => {
  if (!point || typeof point !== 'object') {
    throw new TypeError(`${label} must be an object`);
  }

  const { latitude, longitude } = point;
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    throw new TypeError(`${label} must contain finite numeric latitude and longitude`);
  }

  if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
    throw new RangeError(`${label} are outside valid latitude/longitude bounds`);
  }

  return { latitude, longitude };
};

module.exports = { validateCoordinatePair };
