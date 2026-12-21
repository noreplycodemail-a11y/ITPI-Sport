import express from "express";
import {
  registerTeamLeader,
  getAllTeamLeaders,
  deleteTeamLeader,
} from "../controllers/teamLeaderController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerTeamLeader);
router.get("/", protect, getAllTeamLeaders);
router.delete("/:id", protect, deleteTeamLeader);

export default router;
