// backend/config/db.js
import pkg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pkg;

const pool = new Pool({
  user: process.env.DB_USER,      // e.g., 'postgres'
  host: process.env.DB_HOST,      // e.g., 'localhost'
  database: process.env.DB_NAME,  // e.g., 'mydb'
  password: process.env.DB_PASSWORD,  // your password
  port: process.env.DB_PORT,      // usually 5432
});

export default pool;
