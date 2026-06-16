const LiveUpdate = require("../models/LiveUpdate");

const initSocket = (io) => {
  io.on("connection", (socket) => {
    console.log(`🔌 Client connected: ${socket.id}`);

    // Send current live updates on connect
    LiveUpdate.find({ isActive: true })
      .sort({ createdAt: -1 })
      .limit(10)
      .then((updates) => {
        socket.emit("initial_live_updates", updates);
      });

    // Client can subscribe to specific service
    socket.on("subscribe_service", (serviceId) => {
      socket.join(`service_${serviceId}`);
      console.log(`📡 ${socket.id} subscribed to ${serviceId}`);
    });

    socket.on("disconnect", () => {
      console.log(`❌ Client disconnected: ${socket.id}`);
    });
  });

  // Broadcast a live update to all connected clients
  const broadcastUpdate = (update) => {
    io.emit("live_update", update);
    if (update.serviceId) {
      io.to(`service_${update.serviceId}`).emit("service_update", update);
    }
  };

  return { broadcastUpdate };
};

module.exports = initSocket;