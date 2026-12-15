import express from "express";
import {
  createEnquiry,
  getAllEnquiries,
  deleteEnquiry,
} from "../controllers/contactController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/create", createEnquiry);
router.get("/", protect, getAllEnquiries);
router.delete("/:id", protect, deleteEnquiry);

export default router;
