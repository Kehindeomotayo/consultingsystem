'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('support_tickets', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.literal('uuid_generate_v4()'),
        primaryKey: true,
      },
      user_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id'
        },
      },
      agent_id: {
        type: Sequelize.UUID,
        allowNull: true,
        references: {
          model: 'users',
          key: 'id'
        },
      },
      consultation_id: {
        type: Sequelize.UUID,
        allowNull: true,
        references: {
          model: 'consultations',
          key: 'id'
        },
      },
      subject: {
        type: Sequelize.STRING(200),
        allowNull: false
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      priority: {
        type: Sequelize.ENUM('low', 'medium', 'high', 'urgent'),
        defaultValue: 'medium'
      },
      status: {
        type: Sequelize.ENUM('open', 'assigned', 'in_progress', 'resolved', 'closed'),
        defaultValue: 'open'
      },
      category: {
        type: Sequelize.ENUM('technical', 'billing', 'account', 'general'),
        defaultValue: 'general'
      },
      resolved_at: {
        type: Sequelize.DATE,
        allowNull: true
      },
      closed_at: {
        type: Sequelize.DATE,
        allowNull: true
      },
      created_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.fn('NOW')
      },
      updated_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.fn('NOW')
      }
    });

    // Indexes
    await queryInterface.addIndex('support_tickets', ['user_id']);
    await queryInterface.addIndex('support_tickets', ['agent_id']);
    await queryInterface.addIndex('support_tickets', ['status']);
    await queryInterface.addIndex('support_tickets', ['priority']);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeIndex('support_tickets', ['user_id']);
    await queryInterface.removeIndex('support_tickets', ['agent_id']);
    await queryInterface.removeIndex('support_tickets', ['status']);
    await queryInterface.removeIndex('support_tickets', ['priority']);
    await queryInterface.dropTable('support_tickets');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_support_tickets_priority";');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_support_tickets_status";');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_support_tickets_category";');
  }
};
