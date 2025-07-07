'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('consultations', 'support_ticket_id', {
      type: Sequelize.UUID,
      allowNull: true,
      references: {
        model: 'support_tickets',
        key: 'id'
      },
      onDelete: 'SET NULL',
      field: 'support_ticket_id'
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn('consultations', 'support_ticket_id');
  }
};
