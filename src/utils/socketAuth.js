function createSocketAuth(verify, findUser) {
  return async (socket, next) => {
    try {
      const token = socket.handshake.auth?.token;
      if (!token) throw new Error('Missing token');
      const payload = verify(token);
      const user = await findUser(payload.id);
      if (!user || user.role !== 'driver') throw new Error('Driver access required');
      socket.data.driverId = String(user._id);
      next();
    } catch (_) { next(new Error('Unauthorized')); }
  };
}
module.exports = { createSocketAuth };
