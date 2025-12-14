const db = require('../db');

exports.purchaseSweet = (req, res) => {
  const { id } = req.params;
  const { quantity } = req.body;
  const userId = req.user.id;

  if (!quantity || quantity <= 0) {
    return res.status(400).json({ message: 'Invalid quantity' });
  }

  db.get('SELECT * FROM sweets WHERE id = ?', [id], (err, sweet) => {
    if (err) {
      return res.status(500).json({ message: 'Database error' });
    }

    if (!sweet) {
      return res.status(404).json({ message: 'Sweet not found' });
    }

    if (sweet.quantity < quantity) {
      return res.status(400).json({ message: 'Insufficient stock' });
    }

    const totalPrice = sweet.price * quantity;

    db.serialize(() => {
      // Insert purchase record
      db.run(
        'INSERT INTO purchases (userId, sweetId, quantity, totalPrice) VALUES (?, ?, ?, ?)',
        [userId, id, quantity, totalPrice]
      );

      // Update sweet quantity
      db.run('UPDATE sweets SET quantity = quantity - ? WHERE id = ?', [quantity, id], function (err) {
        if (err) {
          return res.status(500).json({ message: 'Error processing purchase' });
        }
        res.json({ message: 'Purchase successful', totalPrice });
      });
    });
  });
};

exports.restockSweet = (req, res) => {
  const { id } = req.params;
  const { quantity } = req.body;

  if (!quantity || quantity <= 0) {
    return res.status(400).json({ message: 'Invalid quantity' });
  }

  db.run('UPDATE sweets SET quantity = quantity + ? WHERE id = ?', [quantity, id], function (err) {
    if (err) {
      return res.status(500).json({ message: 'Error restocking' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ message: 'Sweet not found' });
    }
    res.json({ message: 'Restock successful' });
  });
};
