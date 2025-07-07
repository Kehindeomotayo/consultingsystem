'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('messages', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.literal('uuid_generate_v4()'),
        primaryKey: true,
      },
      content: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      consultation_id: {
        type: Sequelize.UUID,
        allowNull: true,
        references: {
          model: 'consultations',
          key: 'id',
        },
        onDelete: 'CASCADE',
      },
      ticket_id: {
        type: Sequelize.UUID,
        allowNull: true,
        references: {
          model: 'support_tickets',
          key: 'id',
        },
        onDelete: 'CASCADE',
      },
      sender_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id',
        },
        onDelete: 'CASCADE',
      },
      seen_at: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      created_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.fn('NOW'),
      },
      updated_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.fn('NOW'),
      },
    });

    // Indexes
    await queryInterface.addIndex('messages', ['consultation_id']);
    await queryInterface.addIndex('messages', ['sender_id']);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeIndex('messages', ['consultation_id']);
    await queryInterface.removeIndex('messages', ['sender_id']);
    await queryInterface.dropTable('messages');
  },
};
