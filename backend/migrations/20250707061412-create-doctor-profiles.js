'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('doctor_profiles', {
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
      first_name: {
        type: Sequelize.STRING,
      },
      last_name: {
        type: Sequelize.STRING,
      },
      role: {
        type: Sequelize.ENUM('patient', 'doctor', 'lab', 'pharmacy'),
        allowNull: false,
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
      bio: {
        type: Sequelize.TEXT,
      },
      date_of_birth: {
        type: Sequelize.DATE,
      },
      gender: {
        type: Sequelize.STRING,
      },
      address: {
        type: Sequelize.STRING,
      },
      phone: {
        type: Sequelize.STRING,
      },
      specialization: {
        type: Sequelize.STRING,
      },
      licence_number: {
        type: Sequelize.STRING,
      },
      years_of_experience: {
        type: Sequelize.INTEGER,
      },
      education: {
        type: Sequelize.TEXT,
      },
      hospital_affiliation: {
        type: Sequelize.STRING,
      },
      cv_url: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      degree_certificate_url: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      background_check_url: {
        type: Sequelize.STRING,
        allowNull: true,
      },

      // Reference 1
      reference_name_1: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      reference_email_1: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      reference_hospital_1: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      reference_phone_1: {
        type: Sequelize.STRING,
        allowNull: true,
      },

      // Reference 2
      reference_name_2: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      reference_email_2: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      reference_hospital_2: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      reference_phone_2: {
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
    await queryInterface.dropTable('doctor_profiles');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_doctor_profiles_role";');
  }
};
