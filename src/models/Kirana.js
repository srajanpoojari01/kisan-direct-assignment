const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Kirana = sequelize.define('Kirana', {
    id: {
        type: DataTypes.STRING,
        primaryKey: true
    },
    shop_name: {
        type: DataTypes.STRING
    },
    owner: {
        type: DataTypes.STRING
    },
    phone: {
        type: DataTypes.STRING
    },
    location_km: {
        type: DataTypes.INTEGER
    }
});

module.exports = Kirana;