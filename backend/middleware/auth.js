// Authentication & Authorization Middleware
// Handles JWT token verification and role-based access control

const jwt = require('jsonwebtoken');

// JWT secret key for signing and verifying tokens
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

/**
 * Authenticate middleware - Verifies JWT token from request headers
 * Extracts token from "Authorization: Bearer <token>" header
 * Sets req.user with decoded token data if valid
 */
const authenticate = (req, res, next) => {
  // Extract token from Authorization header (format: "Bearer <token>")
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }

  try {
    // Verify and decode JWT token
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // Store user info in request for later use
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};

/**
 * Authorize middleware - Checks if user has required role
 * @param {string[]} roles - Array of allowed roles (e.g., ['admin'])
 */
const authorize = (roles = []) => {
  return (req, res, next) => {
    // Verify user's role matches one of the allowed roles
    if (roles.length && !roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Access denied' });
    }
    next();
  };
};

module.exports = { authenticate, authorize, JWT_SECRET };
