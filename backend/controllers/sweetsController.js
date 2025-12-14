const db = require('../db');

exports.addSweet = (req, res) => {
  const { name, category, price, quantity } = req.body;

  if (!name || !category || price === undefined || quantity === undefined) {
    return res.status(400).json({ message: 'All fields required' });
  }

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

exports.getSweets = (req, res) => {
  db.all('SELECT * FROM sweets', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ message: 'Error fetching sweets' });
    }
    res.json(rows);
  });
};

exports.searchSweets = (req, res) => {
  const { name, category, minPrice, maxPrice } = req.query;

  let query = 'SELECT * FROM sweets WHERE 1=1';
  const params = [];

  if (name) {
    query += ' AND name LIKE ?';
    params.push(`%${name}%`);
  }

  if (category) {
    query += ' AND category = ?';
    params.push(category);
  }

  if (minPrice !== undefined) {
    query += ' AND price >= ?';
    params.push(minPrice);
  }

  if (maxPrice !== undefined) {
    query += ' AND price <= ?';
    params.push(maxPrice);
  }

  db.all(query, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ message: 'Error searching sweets' });
    }
    res.json(rows);
  });
};

exports.updateSweet = (req, res) => {
  const { id } = req.params;
  const { name, category, price, quantity } = req.body;

  db.run(
    'UPDATE sweets SET name = ?, category = ?, price = ?, quantity = ? WHERE id = ?',
    [name, category, price, quantity, id],
    function (err) {
      if (err) {
        return res.status(500).json({ message: 'Error updating sweet' });
      }
      if (this.changes === 0) {
        return res.status(404).json({ message: 'Sweet not found' });
      }
      res.json({ id, name, category, price, quantity });
    }
  );
};

exports.deleteSweet = (req, res) => {
  const { id } = req.params;

  db.run('DELETE FROM sweets WHERE id = ?', [id], function (err) {
    if (err) {
      return res.status(500).json({ message: 'Error deleting sweet' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ message: 'Sweet not found' });
    }
    res.json({ message: 'Sweet deleted' });
  });
};
