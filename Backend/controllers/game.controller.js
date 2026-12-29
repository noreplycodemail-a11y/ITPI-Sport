import mongoose from "mongoose";
import Game from "../models/game.model.js";
import { runPaginatedQuery } from "../utils/paginate.js";

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const createGame = async (req, res) => {
  try {
    const { name, isActive } = req.body;
    const createdUser = req.user?._id;

    if (!name || !name.trim()) {
      return res.status(400).json({ message: "Game name is required" });
    }

    const trimmedName = name.trim();

    // case-insensitive duplicate check
    const existing = await Game.findOne({
      name: { $regex: `^${trimmedName}$`, $options: "i" },
    });
    if (existing) {
      return res.status(400).json({ message: "Game already exists" });
    }

    console.log(req.user); // Log the user object to verify it's being set correctly

    const game = await Game.create({
      name: trimmedName,
      isActive: isActive === undefined ? true : Boolean(isActive),
      addedby: createdUser || null,
    });

    res.status(201).json({ message: "Game created successfully", game });
  } catch (error) {
    console.error("Create game error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const getAllGames = async (req, res) => {
  try {
    const filter = {};
    if (req.query.active === "true") filter.isActive = true;
    if (req.query.active === "false") filter.isActive = false;

    const search = req.query.search?.trim();
    if (search) {
      filter.name = new RegExp(escapeRegex(search), "i");
    }

    const { items: games, meta } = await runPaginatedQuery(
      Game,
      filter,
      (q) => q.populate("addedby", "name email role").sort({ createdAt: 1 }),
      req.query
    );

    res.status(200).json({ count: games.length, ...meta, games });
  } catch (error) {
    console.error("Get games error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const getAllGamesForWebsite = async (req, res) => {
  try {
    const filter = {};
    if (req.query.active === "true") filter.isActive = true;
    if (req.query.active === "false") filter.isActive = false;

    const games = await Game.find(filter).select("-addedby")



    res.status(200).json({ count: games.length, games });
  } catch (error) {
    console.error("Get games error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const updateGame = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, isActive } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid game ID" });
    }

    const game = await Game.findById(id);
    if (!game) {
      return res.status(404).json({ message: "Game not found" });
    }

    // only allow specific fields
    if (name !== undefined) {
      if (!name.trim()) {
        return res.status(400).json({ message: "Game name cannot be empty" });
      }
      const duplicate = await Game.findOne({
        name: { $regex: `^${name.trim()}$`, $options: "i" },
        _id: { $ne: id },
      });
      if (duplicate) {
        return res.status(400).json({ message: "Game name already exists" });
      }
      game.name = name.trim();
    }

    if (isActive !== undefined) {
      game.isActive = Boolean(isActive);
    }

    await game.save();

    res.status(200).json({ message: "Game updated successfully", game });
  } catch (error) {
    console.error("Update game error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const deleteGame = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid game ID" });
    }

    const game = await Game.findByIdAndDelete(id);
    if (!game) {
      return res.status(404).json({ message: "Game not found" });
    }

    res.status(200).json({ message: "Game deleted successfully" });
  } catch (error) {
    console.error("Delete game error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};