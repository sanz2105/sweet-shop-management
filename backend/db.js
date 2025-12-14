// Database Configuration Module
// Initializes SQLite database and creates required tables for the application

const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Set database file path
const dbPath = path.join(__dirname, 'sweets.db');

// Initialize database connection to SQLite
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Database connection error:', err);
  } else {
    console.log('Connected to SQLite database');
  }
});

/**
 * Initialize database schema
 * Creates users, sweets, and purchases tables if they don't exist
 */
const initializeDB = () => {
  db.serialize(() => {
    // Users table: stores user accounts and authentication data
    db.run(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        role TEXT DEFAULT 'user',
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Sweets table
    db.run(`
      CREATE TABLE IF NOT EXISTS sweets (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        category TEXT NOT NULL,
        price REAL NOT NULL,
        quantity INTEGER NOT NULL,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Purchases table
    db.run(`
      CREATE TABLE IF NOT EXISTS purchases (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        userId INTEGER NOT NULL,
        sweetId INTEGER NOT NULL,
        quantity INTEGER NOT NULL,
        totalPrice REAL NOT NULL,
        purchaseDate DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY(userId) REFERENCES users(id),
        FOREIGN KEY(sweetId) REFERENCES sweets(id)
      )
    `);
  });
};

initializeDB();

module.exports = db;
