const express = require('express');
const { Pool} = require('pg');

const app = express();
const port = 8080

const pool = new Pool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

app.get('/', async (req, res) => {
    try {
        const result = await pool.query("SELECT NOW() as current_time;");
        res.json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
})

app.listen(port, () => {
    console.log(`Webapp listening on port ${port}!`)
});
