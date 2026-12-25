import express from "express";
import {
  createGame,
  getAllGames,
  updateGame,
  deleteGame,
  getAllGamesForWebsite,
} from "../controllers/game.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/create", authMiddleware, createGame);
router.get("/get", getAllGames);
router.get("/getForWebsite", getAllGamesForWebsite);
router.put("/update/:id", authMiddleware, updateGame);
router.delete("/delete/:id", authMiddleware, deleteGame);

export default router;
