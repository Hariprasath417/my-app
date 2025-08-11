function initializeSocket(io) {
  io.on('connection', (socket) => {
    socket.on('subscribe_event', (eventId) => {
      if (eventId) {
        socket.join(eventId);
      }
    });

    socket.on('unsubscribe_event', (eventId) => {
      if (eventId) {
        socket.leave(eventId);
      }
    });
  });
}

module.exports = { initializeSocket };