import pool from "../config/db.js";

let otpStore = {}; // For testing only — use Redis/DB in production

// Send OTP
export const sendOtp = async (req, res) => {
  try {
    const { mobile_no } = req.body;

    if (!/^\d{10}$/.test(mobile_no)) {
      return res.status(400).json({ success: false, error: "Invalid mobile number" });
    }

    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Store OTP temporarily
    otpStore[mobile_no] = { otp, expiresAt: Date.now() + 5 * 60 * 1000 };

    console.log(`📲 OTP for ${mobile_no} is ${otp} (for testing)`);

    // TODO: Integrate SMS API (e.g., Twilio, MSG91, Fast2SMS) to send the OTP

    res.json({ success: true, message: "OTP sent successfully" });
  } catch (error) {
    console.error("Send OTP Error:", error);
    res.status(500).json({ success: false, error: "Server error" });
  }
};

// Verify OTP
export const verifyOtp = async (req, res) => {
  try {
    const { mobile_no, otp } = req.body;

    if (!otpStore[mobile_no]) {
      return res.status(400).json({ success: false, error: "No OTP found. Please request again." });
    }

    const storedOtp = otpStore[mobile_no];

    if (Date.now() > storedOtp.expiresAt) {
      delete otpStore[mobile_no];
      return res.status(400).json({ success: false, error: "OTP expired" });
    }

    if (storedOtp.otp !== otp) {
      return res.status(400).json({ success: false, error: "Invalid OTP" });
    }

    // ✅ Update database: is_mobile_verified = true
    await pool.query(
      `UPDATE users SET is_mobile_verified = true WHERE mobile_no = $1`,
      [mobile_no]
    );

    delete otpStore[mobile_no];

    res.json({ success: true, message: "Mobile number verified successfully" });
  } catch (error) {
    console.error("Verify OTP Error:", error);
    res.status(500).json({ success: false, error: "Server error" });
  }
};
