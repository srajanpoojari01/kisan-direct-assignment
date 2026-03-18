const sequelize = require('./src/config/db');

const Farmer = require('./src/models/Farmer');
const Kirana = require('./src/models/Kirana');
const Product = require('./src/models/Product');

const seedData = async () => {
    try {
        await sequelize.sync();

        await Farmer.bulkCreate([
            { id: 'F1', name: 'Ramesh Patil', phone: '9876543210', location_km: 5 },
            { id: 'F2', name: 'Sunita Devi', phone: '9123456789', location_km: 18 },
            { id: 'F3', name: 'Arjun Rao', phone: '9988776655', location_km: 35 },
            { id: 'F4', name: 'Lakshmi Naik', phone: '9871234567', location_km: 52 },
            { id: 'F5', name: 'Bhim Yadav', phone: '9765432100', location_km: 70 },
            { id: 'F6', name: 'Meena Sharma', phone: '9654321098', location_km: 88 }
        ]);

     
        await Kirana.bulkCreate([
            { id: 'K1', shop_name: 'Sai Grocery', owner: 'Mahesh', phone: '9000100001', location_km: 10 },
            { id: 'K2', shop_name: 'Jai Mart', owner: 'Priya', phone: '9000100002', location_km: 22 },
            { id: 'K3', shop_name: 'Om Stores', owner: 'Suresh', phone: '9000100003', location_km: 40 },
            { id: 'K4', shop_name: 'Devi Provisions', owner: 'Anita', phone: '9000100004', location_km: 55 },
            { id: 'K5', shop_name: 'Balaji Shop', owner: 'Ravi', phone: '9000100005', location_km: 65 },
            { id: 'K6', shop_name: 'Guru Traders', owner: 'Deepa', phone: '9000100006', location_km: 78 },
            { id: 'K7', shop_name: 'Mahalaxmi Store', owner: 'Kiran', phone: '9000100007', location_km: 92 },
            { id: 'K8', shop_name: 'Shree Bazaar', owner: 'Pooja', phone: '9000100008', location_km: 48 }
        ]);

        await Product.bulkCreate([
            { id: 'P1', name: 'Tomato', category: 'Vegetable' },
            { id: 'P2', name: 'Onion', category: 'Vegetable' },
            { id: 'P3', name: 'Potato', category: 'Vegetable' },
            { id: 'P4', name: 'Banana', category: 'Fruit' },
            { id: 'P5', name: 'Apple', category: 'Fruit' },
            { id: 'P6', name: 'Rice', category: 'Grain' }
        ]);

        console.log("Data Seeded Successfully");
        process.exit();
    } catch (error) {
        console.log(" Error:", error);
    }
};

seedData();