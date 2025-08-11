export const registerSocketHandlers = (io) => {
  io.on("connection", (socket) => {
    socket.on("user:online", (user) => {
      socket.broadcast.emit("user:online", user)
    })
  })
}
