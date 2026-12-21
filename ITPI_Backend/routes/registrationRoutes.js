import express from "express";
import {
  createChapterNomination,
  getChapterNominations,
  deleteChapterNomination,
  createIndividualDelegate,
  getIndividualDelegates,
  deleteIndividualDelegate,
} from "../controllers/registrationController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Chapter Nominations
router.post("/chapter", createChapterNomination);
router.get("/chapter", protect, getChapterNominations);
router.delete("/chapter/:id", protect, deleteChapterNomination);

// Individual Delegates
router.post("/individual", createIndividualDelegate);
router.get("/individual", protect, getIndividualDelegates);
router.delete("/individual/:id", protect, deleteIndividualDelegate);

export default router;
