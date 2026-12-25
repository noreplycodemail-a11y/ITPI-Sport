import express from "express";
import {
  createGame,
  getAllGames,
  updateGame,
  deleteGame,
} from "../controllers/game.controller.js";
import authMiddleware, { adminOnly } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/create", authMiddleware, adminOnly, createGame);
router.get("/get", getAllGames);
router.get("/getForWebsite", getAllGames);
router.put("/update/:id", authMiddleware, adminOnly, updateGame);
router.delete("/delete/:id", authMiddleware, adminOnly, deleteGame);

export default router;
