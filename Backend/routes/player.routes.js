import express from "express";
import {
  createPlayer,
  getAllPlayers,
  updatePlayer,
  deletePlayer,
} from "../controllers/player.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const playerRouter = express.Router();

playerRouter.post("/create", authMiddleware, createPlayer);
playerRouter.get("/get", authMiddleware, getAllPlayers);
playerRouter.put("/update/:id", authMiddleware, updatePlayer);
playerRouter.delete("/delete/:id", authMiddleware, deletePlayer);

export default playerRouter;  
