'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('patient_profiles', {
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
      first_name: {
        type: Sequelize.STRING,
      },
      last_name: {
        type: Sequelize.STRING,
      },
      middle_name: {
        type: Sequelize.STRING,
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
      blood_type: {
        type: Sequelize.ENUM('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'),
      },
      height: {
        type: Sequelize.DECIMAL(5, 2),
      },
      weight: {
        type: Sequelize.DECIMAL(5, 2),
      },
      allergies: {
        type: Sequelize.TEXT,
      },
      medical_history: {
        type: Sequelize.TEXT,
      },
      emergency_contact_name: {
        type: Sequelize.STRING,
      },
      emergency_contact_relationship: {
        type: Sequelize.STRING,
      },
      emergency_contact_phone: {
        type: Sequelize.STRING,
      },
      insurance_number: {
        type: Sequelize.STRING,
      },
      insurance_provider: {
        type: Sequelize.STRING,
      },
      smokes: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
      },
      drinks_alcohol: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
      },
      uses_drugs: {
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
    await queryInterface.dropTable('patient_profiles');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_patient_profiles_role";');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_patient_profiles_blood_type";');
  }
};
