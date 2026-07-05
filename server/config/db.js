// const sqlite3 = require("sqlite3").verbose();
// const path = require("path");

// // Database file path
// const dbPath = path.join(__dirname, "../database/finance.db");

// // Create connection
// const db = new sqlite3.Database(dbPath, (err) => {
//     if (err) {
//         console.error("❌ Error connecting to SQLite:", err.message);
//     } else {
//         console.log("✅ Connected to SQLite Database");
//     }
// });

// module.exports = db;
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const dbPath = path.join(__dirname, "../database/finance.db");

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error("❌ Error connecting to SQLite:", err.message);
    } else {
        console.log("✅ Connected to SQLite Database");
    }
});

// Create Users Table
db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `, (err) => {
        if (err) {
            console.log("❌ Error creating users table:", err.message);
        } else {
            console.log("✅ Users table ready");
        }
    });

        db.run(`
        CREATE TABLE IF NOT EXISTS transactions (

            id INTEGER PRIMARY KEY AUTOINCREMENT,

            user_id INTEGER NOT NULL,

            type TEXT NOT NULL,

            amount REAL NOT NULL,

            category TEXT NOT NULL,

            payment_method TEXT NOT NULL,

            description TEXT NOT NULL,

            notes TEXT,

            date TEXT NOT NULL,

            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

            FOREIGN KEY(user_id) REFERENCES users(id)

        )
    `, (err) => {

        if (err) {
            console.log("❌ Error creating transactions table:", err.message);
        } else {
            console.log("✅ Transactions table ready");
        }

    });

        db.run(`
        CREATE TABLE IF NOT EXISTS budgets (

            id INTEGER PRIMARY KEY AUTOINCREMENT,

            user_id INTEGER NOT NULL,

            name TEXT NOT NULL,

            category TEXT NOT NULL,

            amount REAL NOT NULL,

            period TEXT NOT NULL,

            start_date TEXT NOT NULL,

            end_date TEXT NOT NULL,

            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

            FOREIGN KEY(user_id) REFERENCES users(id)

        )
    `, (err) => {

        if (err) {
            console.log("❌ Error creating budgets table:", err.message);
        } else {
            console.log("✅ Budgets table ready");
        }

    });

    db.run(`
    CREATE TABLE IF NOT EXISTS goals (

        id INTEGER PRIMARY KEY AUTOINCREMENT,

        user_id INTEGER NOT NULL,

        name TEXT NOT NULL,

        target_amount REAL NOT NULL,

        current_amount REAL DEFAULT 0,

        deadline TEXT,

        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

        FOREIGN KEY(user_id) REFERENCES users(id)

    )
`, (err) => {

    if (err) {
        console.log("❌ Error creating goals table:", err.message);
    } else {
        console.log("✅ Goals table ready");
    }

});


});

module.exports = db;