const sequelize = require('../config/db');

const Order = require('../models/Order');
const Inventory = require('../models/Inventory');
const Farmer = require('../models/Farmer');
const OrderFulfillment = require('../models/OrderFulfillment');
const Kirana = require('../models/Kirana');

const fulfillOrder = async (orderId) => {
    const t = await sequelize.transaction();

    try {
        //  Get Order
        const order = await Order.findByPk(orderId, { transaction: t });

        if (!order) {
            throw new Error("Order not found");
        }

        // Prevent re-fulfillment
        if (order.status !== 'pending') {
            throw new Error("Order already processed");
        }

        //  Get Kirana
        const kirana = await Kirana.findByPk(order.kirana_id, { transaction: t });

        if (!kirana) {
            throw new Error("Kirana not found");
        }

        //  Today's date
        const today = new Date().toISOString().split('T')[0];

        // Get inventory
        const inventories = await Inventory.findAll({
            where: {
                product_id: order.product_id,
                date: today
            },
            transaction: t
        });

        if (inventories.length === 0) {
            throw new Error("No farmers have this product today");
        }

        // Build farmer list
        let farmers = [];

        for (let inv of inventories) {
            if (inv.quantity <= 0) continue;

            const farmer = await Farmer.findByPk(inv.farmer_id, { transaction: t });
            if (!farmer) continue;

            const distance = Math.abs(farmer.location_km - kirana.location_km);

            farmers.push({
                farmer_id: farmer.id,
                available: inv.quantity,
                distance,
                price: inv.price_per_kg,
                inventory: inv
            });
        }

        if (farmers.length === 0) {
            throw new Error("No available stock for this product");
        }

        // Cost optimization
        const DELIVERY_COST = 2;

        farmers = farmers.map(f => ({
            ...f,
            total_cost: (f.price * f.available) + (f.distance * DELIVERY_COST)
        }));

        // Smart sorting
        farmers.sort((a, b) => {
            if (Math.abs(a.distance - b.distance) <= 10) {
                return a.total_cost - b.total_cost;
            }
            return a.distance - b.distance;
        });

        // Allocate stock
        let remaining = order.quantity;
        let result = [];

        for (let f of farmers) {
            if (remaining <= 0) break;

            let take = Math.min(f.available, remaining);

            if (take > 0) {
                result.push({
                    farmer_id: f.farmer_id,
                    quantity: take,
                    distance: f.distance
                });

                // Update inventory
                f.inventory.quantity -= take;
                await f.inventory.save({ transaction: t });

                remaining -= take;
            }
        }
        //MERGE SAME FARMERS
const merged = {};

for (let r of result) {
    if (!merged[r.farmer_id]) {
        merged[r.farmer_id] = {
            farmer_id: r.farmer_id,
            quantity: 0,
            distance: r.distance
        };
    }

    merged[r.farmer_id].quantity += r.quantity;
}

result = Object.values(merged);

        // Save fulfillment
        for (let r of result) {
            await OrderFulfillment.create({
                order_id: order.id,
                farmer_id: r.farmer_id,
                quantity_supplied: r.quantity,
                distance: r.distance
            }, { transaction: t });
        }

        // Update order status
        order.status = remaining === 0 ? 'assigned' : 'partially_fulfilled';
        await order.save({ transaction: t });

        //  Commit transaction
        await t.commit();

        //  Return response
        return {
            order_id: order.id,
            status: order.status,
            fulfillment: result,
            remaining,
            message:
                remaining > 0
                    ? "Partial fulfillment due to insufficient stock"
                    : "Order fully fulfilled"
        };

    } catch (error) {
        await t.rollback();
        throw error;
    }
};

module.exports = { fulfillOrder };
