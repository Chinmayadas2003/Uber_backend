const passengerRepository = require('../repositories/passengerRepository');
const bookingRepository = require('../repositories/bookingRepository');

const getPassengerBookings = async (passengerId) => {
  return passengerRepository.findPassengerBookings(passengerId);
};

const provideFeedback = async (passengerId, bookingId, rating, feedback) => {
  const booking = await bookingRepository.findBooking({ _id: bookingId, passenger: passengerId });
  if (!booking) throw new Error('Booking not found');
  booking.rating = rating;
  booking.feedback = feedback;
  await booking.save();
};

module.exports = { getPassengerBookings, provideFeedback };
