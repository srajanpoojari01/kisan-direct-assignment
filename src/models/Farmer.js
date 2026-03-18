const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Farmer = sequelize.define('Farmer', {
    id: {
        type: DataTypes.STRING,
        primaryKey: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    phone: {
        type: DataTypes.STRING
    },
    location_km: {
        type: DataTypes.INTEGER
    }
});

module.exports = Farmer;