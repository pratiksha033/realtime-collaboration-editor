require("dotenv").config();

const http = require("http");
const app = require("./app");
const { Server } = require("socket.io");

const documentSocket = require("./sockets/document.socket");
const { createAdapter } = require("@socket.io/redis-adapter");
const { pubClient, subClient } = require("./config/redis");

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" }
});
io.adapter(createAdapter(pubClient, subClient));
documentSocket(io);

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Express REST API
// JWT Authentication
// RBAC Document Permissions
// Prisma ORM
// PostgreSQL Database
// Socket.io Real-time Collaboration
// Autosave System
// Document Version History
// Redis Pub/Sub Scaling
// Docker Infrastructure