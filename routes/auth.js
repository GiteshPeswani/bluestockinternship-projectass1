import express from "express";
import { register, login, verifyMobile } from "../controllers/authController.js";
import { body } from "express-validator";

const router = express.Router();

// Register
router.post(
  "/register",
  [
    body("full_name").notEmpty().withMessage("Full name is required"),
    body("mobile_no").matches(/^\d{10}$/).withMessage("Mobile number must be 10 digits"),
    body("email").isEmail().withMessage("Valid email is required"),
    body("gender").notEmpty().withMessage("Gender is required"),
    body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
  ],
  register
);

// Login
router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Valid email is required"),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  login
);

// Verify Mobile
router.post(
  "/verify-mobile",
  [
    body("mobile_no").matches(/^\d{10}$/).withMessage("Mobile number must be 10 digits"),
  ],
  verifyMobile
);

export default router;
