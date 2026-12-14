const driverRepository = require('../repositories/driverRepository');
const bookingRepository = require('../repositories/bookingRepository');
const locationService = require('./LocationService');
const { validateCoordinatePair } = require('../utils/coordinates');

const updateLocation = async (driverId, { latitude, longitude }) => {
  const point = validateCoordinatePair({ latitude, longitude }, 'location');

  await locationService.addDriverLocation(driverId, point.latitude, point.longitude);
  await driverRepository.updateDriverLocation(driverId, {
    type: 'Point',
    coordinates: [point.longitude, point.latitude]
  });
};

const getDriverBookings = async (driverId) => {
  return bookingRepository.findBookingsByUser(driverId, 'driver');
};

module.exports = { updateLocation, getDriverBookings };
