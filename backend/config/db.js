// import mysql from "mysql2";
// import dotenv from "dotenv";
// dotenv.config();

// const db = mysql.createConnection({
//   host: process.env.DB_HOST,
//   user: process.env.DB_USER,
//   password: process.env.DB_PASSWORD,
//   database: process.env.DB_NAME,
// });

// db.connect((err) => {
//   if (err) {
//     console.error("❌ DB connection failed:", err);
//   } else {
//     console.log("✅ MySQL connected");
//   }
// });

// export default db;

// import pkg from 'pg';
// const { Pool } = pkg;
// import dotenv from 'dotenv';
// dotenv.config();

// const pool = new Pool({
//   host: process.env.DB_HOST,
//   user: process.env.DB_USER,
//   password: process.env.DB_PASSWORD,
//   database: process.env.DB_NAME,
//   port: process.env.DB_PORT,
// });

// pool.connect()
//   .then(() => console.log('✅ DB connected successfully'))
//   .catch(err => console.error('❌ DB connection failed:', err));

// backend/config/db.js  (ESM)
import dotenv from "dotenv";
dotenv.config();

import pkg from 'pg';
const { Pool } = pkg;

const pool = new Pool({
    host: process.env.DB_HOST || '127.0.0.1',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'postgre123',
    database: process.env.DB_NAME || 'loginpage',
    port: Number(process.env.DB_PORT) || 5432,
    // optional: max, idleTimeoutMillis, etc.
});

// immediate connection check
(async () => {
    try {
        const client = await pool.connect();
        console.log("✅ PostgreSQL connected");
        client.release();
    } catch (err) {
        console.error("❌ DB connection failed:", err.message);
        console.error(err);
        process.exit(1); // stop server if DB not reachable
    }
})();



export default pool;