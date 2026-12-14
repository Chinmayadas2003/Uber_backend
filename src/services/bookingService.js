const locationService = require('./LocationService');
const bookingRepository = require('../repositories/bookingRepository');
const { haversineDistance } = require('../utils/distance');
const { validateCoordinatePair } = require('../utils/coordinates');

const BASIC_FARE = 50; // Basic fare in currency units
const RATE_PER_KM = 12; // Rate per kilometer in currency units

const createBooking = async ({ passengerId, source, destination }) => {
  const validSource = validateCoordinatePair(source, 'source');
  const validDestination = validateCoordinatePair(destination, 'destination');
  const distance = haversineDistance(
    validSource.latitude,
    validSource.longitude,
    validDestination.latitude,
    validDestination.longitude
  );
  const fare = BASIC_FARE + (distance * RATE_PER_KM);
  const bookingData = {
    passenger: passengerId,
    source: validSource,
    destination: validDestination,
    fare,
    status: 'pending'
  };

  return bookingRepository.createBooking(bookingData);
};

const findNearbyDrivers = async (location, radius = 5) => {
  const { latitude, longitude } = validateCoordinatePair(location, 'location');
  const radiusKm = Number(radius);

  if (!Number.isFinite(radiusKm) || radiusKm <= 0) {
    throw new Error('Radius must be a positive number');
  }

  return locationService.findNearbyDrivers(longitude, latitude, radiusKm);
};

const assignDriver = async (bookingId, driverId) => {
  const booking = await bookingRepository.updateBookingStatus(bookingId, driverId, 'confirmed');
  if (!booking) throw new Error('Booking already confirmed or does not exist');
  return booking;
};

module.exports = { createBooking, findNearbyDrivers, assignDriver };
