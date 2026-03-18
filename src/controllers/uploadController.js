const XLSX = require('xlsx');
const Inventory = require('../models/Inventory');
const Farmer = require('../models/Farmer');
const Product = require('../models/Product');

const uploadInventory = async (req, res) => {
    try {
        const file = req.file;

        const workbook = XLSX.readFile(file.path);
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const data = XLSX.utils.sheet_to_json(sheet);

        let success = 0;
        let failed = [];

        for (let i = 0; i < data.length; i++) {
            const row = data[i];

            const farmer = await Farmer.findByPk(row['Farmer ID']);
            const product = await Product.findByPk(row['Product ID']);

            if (!farmer || !product) {
                failed.push({ row: i + 1, reason: "Invalid Farmer/Product ID" });
                continue;
            }

            if (row['Quantity (kg)'] <= 0 || row['Price per kg'] <= 0) {
                failed.push({ row: i + 1, reason: "Invalid quantity/price" });
                continue;
            }

            await Inventory.create({
                farmer_id: row['Farmer ID'],
                product_id: row['Product ID'],
                quantity: row['Quantity (kg)'],
                price_per_kg: row['Price per kg'],
                date: new Date()
            });

            success++;
        }

        res.json({
            total: data.length,
            success,
            failed
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error uploading file" });
    }
};

module.exports = { uploadInventory };