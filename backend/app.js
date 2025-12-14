const express = require('express');
const authRoutes = require('./routes/auth');
const sweetsRoutes = require('./routes/sweets');
const inventoryRoutes = require('./routes/inventory');
const { authenticate } = require('./middleware/auth');

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/sweets', authenticate, sweetsRoutes);
app.use('/api/sweets', authenticate, inventoryRoutes);

module.exports = app;
