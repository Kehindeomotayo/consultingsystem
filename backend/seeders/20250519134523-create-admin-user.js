'use strict';
const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcryptjs');

module.exports = {
    async up(queryInterface, Sequelize) {
        const adminExists = await queryInterface.sequelize.query(
            `SELECT id FROM users WHERE email = 'admin@example.com' LIMIT 1`,
            { type: queryInterface.sequelize.QueryTypes.SELECT }
        );

        if (adminExists.length === 0) {
            return queryInterface.bulkInsert('users', [{
                id: uuidv4(),
                email: 'admin@example.com',
                password_hash: await bcrypt.hash('securepassword123', 12),
                first_name: 'System',
                last_name: "Admin",
                role: 'admin',
                is_admin: true,
                is_verified: true,
                admin_privileges: ['manage_users', 'manage_content', 'view_analytics', 'system_config'],
                created_at: new Date(),
                updated_at: new Date()
            }]);
        }
    },

    async down(queryInterface, Sequelize) {
        return queryInterface.bulkDelete('users', { email: 'admin@example.com' });
    }
};