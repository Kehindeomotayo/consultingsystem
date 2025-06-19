const { DataTypes } = require('sequelize');
const { pharmacy } = require('../validators/profileValidators');
const sequelize = require('../config/database').sequelize;

const Inventory = sequelize.define('Inventory', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    medicineName: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    pharmacyId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: 'users', // Assuming you have a Pharmacies model
            key: 'id',
        },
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