import express from "express";
import {
  registerAdmin,
  loginAdmin,
  getMe,
  getAllAdmins,
} from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public route for admin login (issues JWT)
router.post("/login", loginAdmin);

// Protected route to verify current JWT session and return profile
router.get("/me", protect, getMe);

// Protected route to generate/create new admin login ID & password
router.post("/register", protect, registerAdmin);

// Protected route to view all registered admins (passwords hidden)
router.get("/all", protect, getAllAdmins);

export default router;
