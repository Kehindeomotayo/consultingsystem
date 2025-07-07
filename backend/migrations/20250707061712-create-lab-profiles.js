'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('lab_profiles', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.literal('uuid_generate_v4()'),
        primaryKey: true,
      },
      user_id: {
        type: Sequelize.UUID,
        allowNull: false,
        unique: true,
        references: {
          model: 'users',
          key: 'id',
        },
        onDelete: 'CASCADE',
      },
      email: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
      },
      avatar: {
        type: Sequelize.STRING,
        allowNull: true,
        defaultValue: null,
      },
      role: {
        type: Sequelize.ENUM('patient', 'doctor', 'lab', 'pharmacy'),
        allowNull: false,
      },
      status: {
        type: Sequelize.ENUM('active', 'inactive'),
        defaultValue: 'active',
      },
      type: {
        type: Sequelize.STRING,
      },
      lab_name: {
        type: Sequelize.STRING,
      },
      accreditation: {
        type: Sequelize.STRING,
      },
      contact: {
        type: Sequelize.STRING,
      },
      address: {
        type: Sequelize.STRING,
      },
      licence_number: {
        type: Sequelize.STRING,
      },
      services_offered: {
        type: Sequelize.TEXT,
      },
      specializations: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      location: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      established: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      is_verified: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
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
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('lab_profiles');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_lab_profiles_role";');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_lab_profiles_status";');
  }
};
