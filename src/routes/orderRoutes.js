const express = require('express');
const router = express.Router();

const { 
    createOrder, 
    getOrders, 
    getOrderById,
    fulfillOrderController  
} = require('../controllers/orderController');

router.post('/', createOrder);
router.get('/', getOrders);
router.get('/:id', getOrderById);
router.post('/:id/fulfill', fulfillOrderController);

module.exports = router;
