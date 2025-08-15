import express from "express";
import { registerCompany, getCompanyProfile, updateCompanyProfileController } from "../controllers/companyController.js";
import {authMiddleware} from "../middleware/authMiddleware.js";
import { upload } from "../middleware/upload.js";
import { companyRegisterValidators } from "../validators/companyValidators.js";

const router = express.Router();

router.post(
  "/",
  authMiddleware,
  upload.fields([{ name: "logo", maxCount: 1 }, { name: "banner", maxCount: 1 }]),
  companyRegisterValidators,
  registerCompany
);

router.get("/", authMiddleware, getCompanyProfile);

router.put(
  "/",
  authMiddleware,
  upload.fields([{ name: "logo", maxCount: 1 }, { name: "banner", maxCount: 1 }]),
  updateCompanyProfileController
);

export default router;
