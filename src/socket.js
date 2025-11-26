const { Server } = require("socket.io");

const initializeSocket = (server) => {
  const io = new Server(server, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket) => {
    console.log(`User connected: ${socket.id}`);

    socket.on("disconnect", () => {
      console.log(`User disconnected: ${socket.id}`);
    });
    
    // Example event
    socket.on("message", (data) => {
        console.log("Message received:", data);
        io.emit("message", data);
    });
  });

  return io;
};

module.exports = initializeSocket;
