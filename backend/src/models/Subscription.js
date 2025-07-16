const { DataTypes } = require('sequelize');
const sequelize = require('../config/database').sequelize;

const Subscription = sequelize.define('Subscription', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  user: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id',
    },
    onDelete: 'CASCADE',
    field: 'user_id',
  },
  planId: {
    type: DataTypes.STRING,
    allowNull: false,
    field: 'plan_id',
  },
  planName: {
    type: DataTypes.STRING,
    allowNull: false,
    field: 'plan_name',
  },
  amount: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  duration: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  paymentMethod: {
    type: DataTypes.STRING,
    allowNull: false,
    field: 'payment_method',
  },
  status: {
    type: DataTypes.ENUM('pending', 'active', 'cancelled', 'expired', 'failed'),
    defaultValue: 'pending',
  },
  reference: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  startedAt: {
    type: DataTypes.DATE,
    allowNull: true,
    field: 'started_at',
  },
  expiresAt: {
    type: DataTypes.DATE,
    allowNull: true,
    field: 'expires_at',
  }
}, {
  tableName: 'subscriptions',
  timestamps: true,
});

Subscription.associate = (models) => {
  Subscription.belongsTo(models.User, {
    foreignKey: 'user',
    as: 'subscriber',
  });
};

module.exports = Subscription;
