import pool from "../config/db.js";

export const updateUserVerification = async (mobile_no) => {
  await pool.query(
    "UPDATE users SET is_mobile_verified = true WHERE mobile_no = $1",
    [mobile_no]
  );
};
