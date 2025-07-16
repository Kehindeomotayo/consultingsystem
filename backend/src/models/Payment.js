const { DataTypes } = require('sequelize');
const sequelize = require('../config/database').sequelize;

const Payment = sequelize.define('Payment', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  reference: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  subscriptionId: {
    type: DataTypes.UUID,
    allowNull: false,
    field: 'subscription_id',
    references: {
      model: 'subscriptions',
      key: 'id',
    },
    onDelete: 'CASCADE',
  },
  amount: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM('pending', 'successful', 'failed'),
    allowNull: false,
    defaultValue: 'pending',
  },
  gateway: {
    type: DataTypes.ENUM('paypal', 'paystack', 'flutterwave', 'remita', 'paga'),
    allowNull: false,
  },
}, {
  tableName: 'payments',
  timestamps: true,
});

// Associations
Payment.associate = models => {
  Payment.belongsTo(models.Subscription, {
    foreignKey: 'subscriptionId',
    as: 'subscription',
  });
};

module.exports = Payment;
