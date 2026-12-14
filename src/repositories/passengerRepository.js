const Booking = require('../models/booking');
const { bookingFilterForUser } = require('../utils/bookingFilters');

const findPassengerBookings = async (passengerId) => {
  return Booking.find(bookingFilterForUser(passengerId, 'passenger'));
};

module.exports = { findPassengerBookings };
