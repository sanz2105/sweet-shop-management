// Sweets Management Controller
// Handles CRUD operations for sweet products

const db = require('../db');

/**
 * Add a new sweet product to inventory
 * Admin only operation
 */
exports.addSweet = (req, res) => {
  const { name, category, price, quantity } = req.body;

  // Validate all required fields are provided
  if (!name || !category || price === undefined || quantity === undefined) {
    return res.status(400).json({ message: 'All fields required' });
  }

  // Insert new sweet into database
  db.run(
    'INSERT INTO sweets (name, category, price, quantity) VALUES (?, ?, ?, ?)',
    [name, category, price, quantity],
    function (err) {
      if (err) {
        return res.status(500).json({ message: 'Error adding sweet' });
      }
      res.status(201).json({ id: this.lastID, name, category, price, quantity });
    }
  );
};

/**
 * Get all sweets from inventory
 */
exports.getSweets = (req, res) => {
  // Fetch all sweets from database
  db.all('SELECT * FROM sweets', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ message: 'Error fetching sweets' });
    }
    res.json(rows);
  });
};

/**
 * Search and filter sweets by name, category, or price range
 */
exports.searchSweets = (req, res) => {
  // Get query parameters for filtering
  const { name, category, minPrice, maxPrice } = req.query;

  // Build dynamic query based on provided filters
  let query = 'SELECT * FROM sweets WHERE 1=1';
  const params = [];

  // Add name filter if provided (case-insensitive)
  if (name) {
    query += ' AND name LIKE ?';
    params.push(`%${name}%`);
  }

  // Add category filter if provided
  if (category) {
    query += ' AND category = ?';
    params.push(category);
  }

  // Add minimum price filter if provided
  if (minPrice !== undefined) {
    query += ' AND price >= ?';
    params.push(minPrice);
  }

  // Add maximum price filter if provided
  if (maxPrice !== undefined) {
    query += ' AND price <= ?';
    params.push(maxPrice);
  }

  // Execute query with built parameters
  db.all(query, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ message: 'Error searching sweets' });
    }
    res.json(rows);
  });
};

/**
 * Update an existing sweet product
 * Admin only operation
 */
exports.updateSweet = (req, res) => {
  const { id } = req.params;
  const { name, category, price, quantity } = req.body;

  // Update sweet in database with new values
  db.run(
    'UPDATE sweets SET name = ?, category = ?, price = ?, quantity = ? WHERE id = ?',
    [name, category, price, quantity, id],
    function (err) {
      if (err) {
        return res.status(500).json({ message: 'Error updating sweet' });
      }
      // Check if any rows were actually updated
      if (this.changes === 0) {
        return res.status(404).json({ message: 'Sweet not found' });
      }
      res.json({ id, name, category, price, quantity });
    }
  );
};

/**
 * Delete a sweet from inventory
 * Admin only operation
 */
exports.deleteSweet = (req, res) => {
  const { id } = req.params;

  // Remove sweet from database
  db.run('DELETE FROM sweets WHERE id = ?', [id], function (err) {
    if (err) {
      return res.status(500).json({ message: 'Error deleting sweet' });
    }
    // Check if sweet was actually deleted
    if (this.changes === 0) {
      return res.status(404).json({ message: 'Sweet not found' });
    }
    res.json({ message: 'Sweet deleted' });
  });
};
