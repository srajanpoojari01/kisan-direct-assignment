const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const OrderFulfillment = sequelize.define('OrderFulfillment', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    order_id: {
        type: DataTypes.INTEGER
    },
    farmer_id: {
        type: DataTypes.STRING
    },
    quantity_supplied: {
        type: DataTypes.INTEGER
    },
    distance: {
        type: DataTypes.FLOAT
    }
});

module.exports = OrderFulfillment;