// Authentication Routes
// Handles user registration and login endpoints

const express = require('express');
const { register, login } = require('../controllers/authController');

const router = express.Router();

/**
 * POST /api/auth/register
 * Register a new user
 * Body: { email, password }
 * Returns: { token, userId, role }
 */
router.post('/register', register);

/**
 * POST /api/auth/login
 * Authenticate user with email and password
 * Body: { email, password }
 * Returns: { token, userId, role }
 */
router.post('/login', login);

module.exports = router;
