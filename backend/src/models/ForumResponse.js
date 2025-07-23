const { DataTypes } = require('sequelize');
const sequelize = require('../config/database').sequelize;

const ForumResponse = sequelize.define('ForumResponse', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  postId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'forum_posts',
      key: 'id'
    },
    onDelete: 'CASCADE',
    field: 'post_id'
  },
  createdBy: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    },
    onDelete: 'CASCADE',
    field: 'created_by'
  },
  createdAt: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
    field: 'created_at'
  }
}, {
  tableName: 'forum_responses',
  timestamps: true
});

module.exports = ForumResponse;
