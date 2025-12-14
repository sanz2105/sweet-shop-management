// Inventory Management Controller
// Handles purchase and restock operations for sweets

const db = require('../db');

/**
 * Process a sweet purchase
 * Reduces inventory quantity and records purchase transaction
 * Prevents purchase if insufficient stock available
 */
exports.purchaseSweet = (req, res) => {
  const { id } = req.params;
  const { quantity } = req.body;
  const userId = req.user.id; // Get user ID from authenticated request

  // Validate quantity
  if (!quantity || quantity <= 0) {
    return res.status(400).json({ message: 'Invalid quantity' });
  }

  // Find sweet in inventory
  db.get('SELECT * FROM sweets WHERE id = ?', [id], (err, sweet) => {
    if (err) {
      return res.status(500).json({ message: 'Database error' });
    }

    if (!sweet) {
      return res.status(404).json({ message: 'Sweet not found' });
    }

    // Check if sufficient quantity is available
    if (sweet.quantity < quantity) {
      return res.status(400).json({ message: 'Insufficient stock' });
    }

    // Calculate total price
    const totalPrice = sweet.price * quantity;

    // Execute purchase transaction
    db.serialize(() => {
      // Record purchase in purchases table
      db.run(
        'INSERT INTO purchases (userId, sweetId, quantity, totalPrice) VALUES (?, ?, ?, ?)',
        [userId, id, quantity, totalPrice]
      );

      // Decrease sweet quantity in inventory
      db.run('UPDATE sweets SET quantity = quantity - ? WHERE id = ?', [quantity, id], function (err) {
        if (err) {
          return res.status(500).json({ message: 'Error processing purchase' });
        }
        res.json({ message: 'Purchase successful', totalPrice });
      });
    });
  });
};

/**
 * Restock a sweet - increase inventory quantity
 * Admin only operation
 */
exports.restockSweet = (req, res) => {
  const { id } = req.params;
  const { quantity } = req.body;

  // Validate quantity to add
  if (!quantity || quantity <= 0) {
    return res.status(400).json({ message: 'Invalid quantity' });
  }

  // Increase sweet quantity in database
  db.run('UPDATE sweets SET quantity = quantity + ? WHERE id = ?', [quantity, id], function (err) {
    if (err) {
      return res.status(500).json({ message: 'Error restocking' });
    }
    // Check if sweet was found and updated
    if (this.changes === 0) {
      return res.status(404).json({ message: 'Sweet not found' });
    }
    res.json({ message: 'Restock successful' });
  });
};
