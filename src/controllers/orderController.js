const Order = require('../models/Order');
const Kirana = require('../models/Kirana');
const Product = require('../models/Product');
const { fulfillOrder } = require('../services/fulfillmentService');


// 🔹 Create Order
const createOrder = async (req, res) => {
    try {
        const { kirana_id, product_id, quantity } = req.body;

        const kirana = await Kirana.findByPk(kirana_id);
        const product = await Product.findByPk(product_id);

        if (!kirana || !product) {
            return res.status(400).json({ message: "Invalid kirana or product" });
        }

        const order = await Order.create({
            kirana_id,
            product_id,
            quantity,
            status: 'pending'
        });

        res.json(order);
    } catch (error) {
        res.status(500).json({ message: "Error creating order" });
    }
};


// 🔹 Get Orders
const getOrders = async (req, res) => {
    try {
        const { status } = req.query;

        let where = {};
        if (status) where.status = status;

        const orders = await Order.findAll({ where });

        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: "Error fetching orders" });
    }
};


// 🔹 Get Order by ID
const OrderFulfillment = require('../models/OrderFulfillment');

const getOrderById = async (req, res) => {
    try {
        const order = await Order.findByPk(req.params.id);

        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        const fulfillment = await OrderFulfillment.findAll({
            where: { order_id: order.id }
        });

        res.json({
            order,
            fulfillment
        });

    } catch (error) {
        res.status(500).json({ message: "Error fetching order" });
    }
};


// 🔥 Fulfillment Controller (DEFINE FIRST)
const fulfillOrderController = async (req, res) => {
    try {
        const result = await fulfillOrder(req.params.id);
        res.json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// ✅ EXPORT AFTER ALL FUNCTIONS
module.exports = {
    createOrder,
    getOrders,
    getOrderById,
    fulfillOrderController
};