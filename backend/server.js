const express = require("express");
const cors = require("cors");
require("dotenv").config();

const mysql = require("mysql2/promise");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

app.get("/", (req, res) => {
    res.json({
        message: "DevOps Production App API is running",
        status: "healthy"
    });
});

app.get("/health", (req, res) => {
    res.json({
        status: "UP"
    });
});

app.get("/api/users", async (req, res) => {
    try {
        const [rows] = await db.query(
            "SELECT id, name, role, created_at FROM users"
        );

        res.json(rows);
    } catch (error) {
        console.error("Database error:", error.message);

        res.status(500).json({
            error: "Database connection failed"
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
