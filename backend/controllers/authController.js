// Authentication Controller
// Handles user registration and login operations

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../db');
const { JWT_SECRET } = require('../middleware/auth');

/**
 * Register a new user account
 * Validates input, hashes password, stores in database
 * Returns JWT token for immediate API access
 */
exports.register = (req, res) => {
  const { email, password } = req.body;

  // Validate required fields
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password required' });
  }

  // Hash password with bcryptjs (10 salt rounds for security)
  const hashedPassword = bcrypt.hashSync(password, 10);

  // Insert new user into database
  db.run(
    'INSERT INTO users (email, password, role) VALUES (?, ?, ?)',
    [email, hashedPassword, 'user'],
    function (err) {
      if (err) {
        return res.status(409).json({ message: 'Email already registered' });
      }

      // Create JWT token valid for 7 days
      const token = jwt.sign({ id: this.lastID, email, role: 'user' }, JWT_SECRET, {
        expiresIn: '7d',
      });

      res.status(201).json({ message: 'User registered', token, userId: this.lastID });
    }
  );
};

/**
 * Login user and return JWT token
 * Authenticates with email and password
 * Returns token for API access and user role
 */
exports.login = (req, res) => {
  const { email, password } = req.body;

  // Validate required fields
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password required' });
  }

  // Find user by email in database
  db.get('SELECT * FROM users WHERE email = ?', [email], (err, user) => {
    if (err) {
      return res.status(500).json({ message: 'Database error' });
    }

    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Verify password using bcryptjs comparison
    const isPasswordValid = bcrypt.compareSync(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({ message: 'Login successful', token, userId: user.id, role: user.role });
  });
};
