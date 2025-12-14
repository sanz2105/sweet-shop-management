// Express Application Configuration
// Main server setup with all routes and middleware

const express = require('express');
const authRoutes = require('./routes/auth');
const sweetsRoutes = require('./routes/sweets');
const inventoryRoutes = require('./routes/inventory');
const { authenticate } = require('./middleware/auth');

const app = express();

// Middleware: Enable CORS for frontend communication
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

// Middleware: Parse incoming JSON requests
app.use(express.json());

// API Routes
// Public authentication routes (no authentication required)
app.use('/api/auth', authRoutes);

// Protected sweets management routes (authentication required)
app.use('/api/sweets', authenticate, sweetsRoutes);

// Protected inventory routes (authentication required)
app.use('/api/sweets', authenticate, inventoryRoutes);

module.exports = app;
