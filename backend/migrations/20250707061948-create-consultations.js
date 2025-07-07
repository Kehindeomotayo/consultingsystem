'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('consultations', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.literal('uuid_generate_v4()'),
        primaryKey: true,
      },
      patient_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id',
        },
        onDelete: 'CASCADE',
      },
      doctor_id: {
        type: Sequelize.UUID,
        allowNull: true,
        references: {
          model: 'users',
          key: 'id',
        },
        onDelete: 'CASCADE',
      },
      type: {
        type: Sequelize.ENUM('text', 'video', 'support', 'referal'),
        allowNull: false,
      },
      status: {
        type: Sequelize.ENUM('active', 'archived', 'pending', 'completed'),
        defaultValue: 'active',
      },
      scheduled_at: {
        type: Sequelize.DATE,
      },
      started_at: {
        type: Sequelize.DATE,
      },
      // supportTicketId: {
      //   type: Sequelize.UUID,
      //   allowNull: true,
      //   references: {
      //     model: 'support_tickets',
      //     key: 'id',
      //   },
      // },
      ended_at: {
        type: Sequelize.DATE,
      },
      notes: {
        type: Sequelize.TEXT,
      },
      created_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW,
      },
      updated_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW,
      },
    });

    // Indexes
    await queryInterface.addIndex('consultations', ['patient_id']);
    await queryInterface.addIndex('consultations', ['doctor_id']);
    await queryInterface.addIndex('consultations', ['status']);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeIndex('consultations', ['patient_id']);
    await queryInterface.removeIndex('consultations', ['doctor_id']);
    await queryInterface.removeIndex('consultations', ['status']);
    await queryInterface.dropTable('consultations');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_consultations_type";');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_consultations_status";');
  }
};
