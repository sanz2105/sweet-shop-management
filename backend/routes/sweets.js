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

router.post('/', authorize(['admin']), addSweet);
router.get('/', getSweets);
router.get('/search', searchSweets);
router.put('/:id', authorize(['admin']), updateSweet);
router.delete('/:id', authorize(['admin']), deleteSweet);

module.exports = router;
