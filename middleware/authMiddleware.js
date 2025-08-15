import admin from "../config/firebase.js";

export const authMiddleware = async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const decodedValue = await admin.auth().verifyIdToken(token);
    req.user = {
      id: decodedValue.uid,
      email: decodedValue.email,
      ...decodedValue
    };
    next();
  } catch (err) {
    console.error("Token verification failed:", err.message);
    return res.status(401).json({ message: "Invalid Token" });
  }
};
