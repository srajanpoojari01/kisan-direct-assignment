const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('kisan_db', 'postgres', 'Sajju@2004', {
    host: 'localhost',
    dialect: 'postgres'
});

sequelize.authenticate()
    .then(() => console.log("DB Connected ✅"))
    .catch(err => console.log("Error:", err));

module.exports = sequelize;