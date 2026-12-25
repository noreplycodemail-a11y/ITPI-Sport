import mongoose from "mongoose";
import Player from "../models/player.model.js";
import Game from "../models/game.model.js";

const canModifyPlayer = (user, player) =>
  user.role === "Admin" || player.addedBy.toString() === user._id.toString();

export const createPlayer = async (req, res) => {
  try {
    const { name } = req.body;
    const addedBy = req.user?._id;
    const gameId =
      req.user?.role === "Teamleader" && req.user.game
        ? req.user.game
        : req.body.game;

    if (!name || !name.trim()) {
      return res.status(400).json({ message: "Player name is required" });
    }

    if (!gameId || !mongoose.Types.ObjectId.isValid(gameId)) {
      return res.status(400).json({ message: "Valid game ID is required" });
    }

    const gameExists = await Game.findById(gameId);
    if (!gameExists) {
      return res.status(404).json({ message: "Game not found" });
    }

    const player = await Player.create({
      name: name.trim(),
      game: gameId,
      addedBy,
    });

    await player.populate("game", "name");
    await player.populate("addedBy", "name email role region");

    res.status(201).json({ message: "Player added successfully", player });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const getAllPlayers = async (req, res) => {
  try {
    const filter = {};

    if (req.user?.role === "Teamleader") {
      filter.addedBy = req.user._id;
    }

    if (req.query.game) {
      if (!mongoose.Types.ObjectId.isValid(req.query.game)) {
        return res.status(400).json({ message: "Invalid game ID" });
      }
      filter.game = req.query.game;
    }

    const players = await Player.find(filter)
      .populate("game", "name")
      .populate("addedBy", "name email role region")
      .sort({ createdAt: -1 });

    res.status(200).json({ count: players.length, players });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const updatePlayer = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, game } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid player ID" });
    }

    const player = await Player.findById(id);
    if (!player) {
      return res.status(404).json({ message: "Player not found" });
    }

    if (!canModifyPlayer(req.user, player)) {
      return res.status(403).json({ message: "Access denied" });
    }

    if (name !== undefined) {
      if (!name.trim()) {
        return res.status(400).json({ message: "Player name cannot be empty" });
      }
      player.name = name.trim();
    }

    if (game !== undefined && req.user.role === "Admin") {
      if (!mongoose.Types.ObjectId.isValid(game) || !(await Game.findById(game))) {
        return res.status(400).json({ message: "Invalid game ID" });
      }
      player.game = game;
    }

    await player.save();
    await player.populate("game", "name");
    await player.populate("addedBy", "name email role region");
    res.status(200).json({ message: "Player updated successfully", player });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const deletePlayer = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid player ID" });
    }

    const player = await Player.findById(id);
    if (!player) {
      return res.status(404).json({ message: "Player not found" });
    }

    if (!canModifyPlayer(req.user, player)) {
      return res.status(403).json({ message: "Access denied" });
    }

    await player.deleteOne();
    res.status(200).json({ message: "Player deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};
