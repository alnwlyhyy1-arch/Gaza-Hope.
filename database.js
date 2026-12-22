
const Database = require("better-sqlite3");
const path = require("path");

// Create database
const db = new Database(
    path.join(__dirname, "gaza-hope.db")
);

// Enable foreign keys
db.pragma("foreign_keys = ON");

// Donors table
db.exec(`
    CREATE TABLE IF NOT EXISTS donors (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        email TEXT,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
`);

// Donations table
db.exec(`
    CREATE TABLE IF NOT EXISTS donations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        donor_id INTEGER,
        amount REAL NOT NULL CHECK(amount > 0),
        currency TEXT NOT NULL DEFAULT 'USD',
        payment_method TEXT NOT NULL DEFAULT 'USDT',
        transaction_hash TEXT UNIQUE,
        status TEXT NOT NULL DEFAULT 'pending',
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (donor_id) REFERENCES donors(id)
    );
`);

console.log("Gaza Hope database created successfully!");

module.exports = db;
