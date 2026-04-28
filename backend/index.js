const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
require('express-async-errors'); // for async error handling
const cors = require('cors');
const dotenv = require('dotenv');

const { connectDB } = require('./src/config/db');
const apiRoutes = require('./src/routes');
const errorHandler = require('./src/middleware/errorHandler');

// Load environment variables
dotenv.config();

// Initialize express
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API routes
app.use('/api', apiRoutes);

// Global error handler
app.use(errorHandler);

// Create HTTP server & socket.io
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

// Make io available in controllers
app.set('io', io);

// Socket.IO handlers
io.on('connection', (socket) => {
  console.log('⚡ Socket connected:', socket.id);

  // User joins room with id + name
  socket.on('join', (user) => {
    if (user?.id && user?.name) {
      socket.join(user.id); // Use ID for room
      console.log(`User ${user.name} (${user.id}) joined their room`);
    }
  });

  socket.on('disconnect', () => {
    console.log('❌ Socket disconnected:', socket.id);
  });
});

// Start server after DB connection
const PORT = process.env.PORT || 5000;
connectDB(process.env.MONGO_URI)
  .then(() => {
    server.listen(PORT, () =>
      console.log(`🚀 Server running on http://localhost:${PORT}`)
    );
  })
  .catch((err) => {
    console.error('❌ DB connection failed:', err);
    process.exit(1);
  });
