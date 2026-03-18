const express = require('express');
const app = express();
const sequelize = require('./config/db');
const uploadRoutes = require('./routes/uploadRoutes');
const orderRoutes = require('./routes/orderRoutes');


require('./models/Farmer');
require('./models/Kirana');
require('./models/Product');

require('./models/Inventory');
require('./models/Order');
require('./models/OrderFulfillment');

app.use(express.json());
app.use('/upload', uploadRoutes);
app.use('/orders', orderRoutes);

app.get('/', (req, res) => {
    res.send("API is running");
});

const startServer = async () => {
    try {
        await sequelize.sync();
        console.log("DB Synced");

        app.listen(3000, () => {
            console.log("Server running on port 3000");
        });
    } catch (error) {
        console.log("Error starting server:", error);
    }
};

startServer();