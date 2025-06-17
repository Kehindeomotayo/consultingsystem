const { DataTypes } = require('sequelize');
const sequelize = require('../config/database').sequelize;

const Inventory = sequelize.define('Inventory', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    medicineName: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    batchNumber: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    expiryDate: {
        type: DataTypes.DATE,
        allowNull: false,
    },
    price: {
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    supplier: {
        type: DataTypes.STRING,
        allowNull: true,
    },
}, {
    tableName: 'inventory',
    timestamps: true,
});

module.exports = Inventory;