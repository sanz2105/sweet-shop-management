// Inventory Management Routes
// Handles purchasing and restocking of sweets
// Any user can purchase, only admins can restock

const express = require('express');
const { authorize } = require('../middleware/auth');
const { purchaseSweet, restockSweet } = require('../controllers/inventoryController');

const router = express.Router();

/**
 * POST /api/sweets/:id/purchase
 * Purchase a sweet - reduces inventory quantity
 * Body: { quantity }
 * Returns: Purchase confirmation with total price
 */
router.post('/:id/purchase', purchaseSweet);

/**
 * POST /api/sweets/:id/restock
 * Restock a sweet - increases inventory quantity (Admin only)
 * Body: { quantity }
 */
router.post('/:id/restock', authorize(['admin']), restockSweet);

module.exports = router;
