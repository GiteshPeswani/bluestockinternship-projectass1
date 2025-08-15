// backend/models/usermodel.js
import pool from "../config/db.js";

export const createUser = async (userData) => {
  const { email, password,full_name, mobile_no, gender} = userData;
  const query = `
    INSERT INTO users (email, password, name, mobile_no, gender)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING id`;
  const values = [email, password, full_name, mobile_no, gender];
  const result = await pool.query(query, values);
  return result.rows[0];
};

export const updateUserVerification = async (mobile_no) => {
  const query = `
    UPDATE users 
    SET is_mobile_verified = true 
    WHERE mobile_no = $1
    RETURNING id`;
  const result = await pool.query(query, [mobile_no]);
  return result.rows[0];
};
export const findUserByEmail = async (email) => {
  const query = `SELECT * FROM users WHERE email = $1 LIMIT 1`;
  const result = await pool.query(query, [email]);
  return result.rows[0];
};

