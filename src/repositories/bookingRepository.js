const Booking = require('../models/booking');
const { bookingFilterForUser } = require('../utils/bookingFilters');

const createBooking = async (bookingData) => {
  const booking = new Booking(bookingData);
  await booking.save();
  return booking;
};

const findBookingById = async (bookingId) => {
  return Booking.findById(bookingId);
};

const findBookingsByUser = async (userId, role) => {
  return Booking.find(bookingFilterForUser(userId, role));
};

const updateBookingStatus = async (bookingId, driverId, status) => {
  return Booking.findOneAndUpdate(
    { _id: bookingId, status: 'pending' },
    { driver: driverId, status },
    { new: true }
  );
};

const findBooking = async (criteria) => {
  return await Booking.findOne(criteria);
};

module.exports = { createBooking, findBookingById, findBookingsByUser, updateBookingStatus, findBooking };