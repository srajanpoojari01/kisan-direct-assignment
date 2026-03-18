const express = require('express');
const router = express.Router();

const { 
    createOrder, 
    getOrders, 
    getOrderById,
    fulfillOrderController   // ✅ MUST be here
} = require('../controllers/orderController');

// routes AFTER import
router.post('/', createOrder);
router.get('/', getOrders);
router.get('/:id', getOrderById);
router.post('/:id/fulfill', fulfillOrderController);

module.exports = router;