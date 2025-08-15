// controllers/authController.js
import { firebaseAuth } from "../services/firebaseservice.js";
import { createUser, updateUserVerification, findUserByEmail } from "../models/usermodel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { validationResult } from "express-validator";


export const register = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { email, password, full_name, mobile_no, gender } = req.body;

  try {
    // 1️⃣ Check in PostgreSQL
    const existingUser = await findUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({ success: false, error: "Email already registered" });
    }

    // 2️⃣ Check in Firebase
    try {
      await firebaseAuth.getUserByEmail(email);
      // If no error is thrown, the user exists in Firebase
      return res.status(400).json({ success: false, error: "Email already registered in Firebase" });
    } catch (firebaseErr) {
      if (firebaseErr.code !== "auth/user-not-found") {
        throw firebaseErr; // Some other Firebase error
      }
      // It's fine, user not found in Firebase
    }

    // 3️⃣ Hash password for PostgreSQL
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4️⃣ Create user in Firebase
    await firebaseAuth.createUser({
      email,
      password,
    });

    // 5️⃣ Save in PostgreSQL
    const newUser = await createUser({
      email,
      password: hashedPassword,
      full_name,
      mobile_no,
      gender,
    });

    res.status(201).json({
      success: true,
      message: "User registered successfully. Please verify your mobile via OTP.",
      data: { user_id: newUser.id },
    });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(400).json({ success: false, error: error.message });
  }
};

// -------------------- LOGIN USER --------------------
export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Find user in PostgreSQL
    const user = await findUserByEmail(email);
    if (!user) {
      return res.status(401).json({ success: false, error: "Invalid email or password" });
    }

    // Compare password with hashed password in PostgreSQL
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, error: "Invalid email or password" });
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "90d" }
    );

    res.status(200).json({
      success: true,
      token,
      user_id: user.id,
      email: user.email,
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ success: false, error: "Server error" });
  }
};

// -------------------- VERIFY MOBILE --------------------
export const verifyMobile = async (req, res) => {
  const { mobile_no } = req.body;

  try {
    await updateUserVerification(mobile_no);

    res.status(200).json({
      success: true,
      message: "Mobile number verified successfully",
    });
  } catch (error) {
    console.error("OTP verification error:", error);
    res.status(400).json({ success: false, error: "Verification failed" });
  }
};
