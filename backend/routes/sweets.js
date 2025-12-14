// Sweets Management Routes
// Handles CRUD operations for sweet products
// Admin can add/update/delete sweets
// All users can view sweets and search

const express = require('express');
const { authorize } = require('../middleware/auth');
const {
  addSweet,
  getSweets,
  searchSweets,
  updateSweet,
  deleteSweet,
} = require('../controllers/sweetsController');

const router = express.Router();

/**
 * POST /api/sweets
 * Add a new sweet (Admin only)
 * Body: { name, category, price, quantity }
 */
router.post('/', authorize(['admin']), addSweet);

/**
 * GET /api/sweets
 * Get all sweets with optional pagination
 * Query: ?page=1&limit=10
 */
router.get('/', getSweets);

/**
 * GET /api/sweets/search
 * Search and filter sweets
 * Query: ?name=xxx&category=yyy&minPrice=1&maxPrice=100
 */
router.get('/search', searchSweets);

/**
 * PUT /api/sweets/:id
 * Update a sweet by ID (Admin only)
 * Body: { name, category, price, quantity }
 */
router.put('/:id', authorize(['admin']), updateSweet);

/**
 * DELETE /api/sweets/:id
 * Delete a sweet by ID (Admin only)
 */
router.delete('/:id', authorize(['admin']), deleteSweet);

module.exports = router;
