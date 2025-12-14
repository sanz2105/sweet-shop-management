// Create Admin User Script
// Adds an admin user to the database

const bcrypt = require('bcryptjs');
const db = require('./db');

const adminEmail = 'admin@sweetshop.com';
const adminPassword = 'Admin@123';

// Hash the admin password
const hashedPassword = bcrypt.hashSync(adminPassword, 10);

// Insert admin user
db.run(
  'INSERT OR REPLACE INTO users (email, password, role) VALUES (?, ?, ?)',
  [adminEmail, hashedPassword, 'admin'],
  function (err) {
    if (err) {
      console.error('Error creating admin user:', err.message);
    } else {
      console.log('✅ Admin user created successfully!');
      console.log('');
      console.log('Admin Credentials:');
      console.log('─────────────────');
      console.log(`Email:    ${adminEmail}`);
      console.log(`Password: ${adminPassword}`);
      console.log('─────────────────');
    }
    setTimeout(() => process.exit(0), 500);
  }
);
