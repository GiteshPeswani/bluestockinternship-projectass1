import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import authRoutes from "./routes/auth.js";
import otpRoutes from "./routes/otp.js";
import companyRoutes from "./routes/companyRoutes.js";


dotenv.config();
const app = express();

// Middleware
app.use(cors({
  origin: "http://localhost:5173", // Your React frontend URL
  credentials: true
}));
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);

// Root test
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
app.use("/api/otp", otpRoutes);
app.use("/api/company", companyRoutes);
