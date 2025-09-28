// db.js

import { Pool } from "pg";
import dotenv from "dotenv";

// Load environment variables from .env file
dotenv.config();


const pool = new Pool({
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
    max: 20, // max number of clients in the pool
    idleTimeoutMillis: 30000, 
    connectionTimeoutMillis: 2000,
});

// Optional: Test the connection on startup
pool.on('connect', () => {
  console.log('✅ Connected to PostgreSQL database pool.');
});

pool.on('error', (err) => {
  console.error('❌ Unexpected error on idle client', err);
  // Process should terminate if a connection error is unrecoverable
  process.exit(-1); 
});

export default pool;