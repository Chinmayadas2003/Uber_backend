const bookingFilterForUser = (userId, role) => {
  if (role === 'driver') return { driver: userId };
  if (role === 'passenger') return { passenger: userId };
  throw new Error('Invalid role');
};

module.exports = { bookingFilterForUser };
