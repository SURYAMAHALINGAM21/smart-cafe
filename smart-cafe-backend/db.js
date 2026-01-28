// smart-cafe-backend/db.js

// Load environment variables from .env file FIRST
require('dotenv').config();

const mysql = require('mysql2');

// Configure your connection details using process.env
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,        
    password: process.env.DB_PASSWORD, // Reads the password from the .env file
    database: process.env.DB_DATABASE,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

const promisePool = pool.promise();

console.log("MySQL Connection Pool created successfully.");

module.exports = promisePool; 