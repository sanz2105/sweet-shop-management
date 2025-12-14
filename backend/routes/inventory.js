const express = require('express');
const { authorize } = require('../middleware/auth');
const { purchaseSweet, restockSweet } = require('../controllers/inventoryController');

const router = express.Router();

router.post('/:id/purchase', purchaseSweet);
router.post('/:id/restock', authorize(['admin']), restockSweet);

module.exports = router;
