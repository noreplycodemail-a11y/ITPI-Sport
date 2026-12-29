import mongoose from "mongoose";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import Player from "../models/player.model.js"; 
import Game from "../models/game.model.js";
import Region from "../models/region.model.js";
import User from "../models/user.model.js";
import { uploadToCloudinary, deleteFromCloudinary } from "../config/cloudinary.js";
import { runPaginatedQuery } from "../utils/paginate.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const canModifyPlayer = (user, player) =>
  user.role === "Admin" ||
  player.teamLeader?.toString() === user._id.toString() ||
  player.addedBy.toString() === user._id.toString();

const deletePlayerAsset = async (fileUrl) => {
  if (!fileUrl) return;
  if (fileUrl.startsWith("/uploads/players/")) {
    fs.unlink(path.join(__dirname, "..", fileUrl), () => {});
    return;
  }
  await deleteFromCloudinary(fileUrl);
};

const playerPopulate = [
  { path: "region", select: "name code" },
  { path: "game", select: "name" },
  { path: "teamLeader", select: "name email role" },
  { path: "addedBy", select: "name email role region" },
];

export const createPlayer = async (req, res) => {
  try {
    const {
      name,
      membershipNo,
      dob,
      aadharNo,
      mailingAddress,
      mobile,
      email,
      chairmanEndorsement,
    } = req.body;

    const addedBy = req.user?._id;
    const isTeamleader = req.user?.role === "Teamleader";

    let teamLeaderId = addedBy;
    let gameId = isTeamleader && req.user.game ? req.user.game : req.body.game;
    let regionId = isTeamleader && req.user.region ? req.user.region : req.body.region;

    if (!isTeamleader) {
      teamLeaderId = req.body.teamLeader;
      if (!teamLeaderId || !mongoose.Types.ObjectId.isValid(teamLeaderId)) {
        return res.status(400).json({ message: "Valid Team Leader is required" });
      }
      const leaderUser = await User.findOne({ _id: teamLeaderId, role: "Teamleader" });
      if (!leaderUser) {
        return res.status(404).json({ message: "Team Leader not found" });
      }
      regionId = leaderUser.region || regionId;
      gameId = leaderUser.game || gameId;
    }

    if (!regionId || !mongoose.Types.ObjectId.isValid(regionId)) {
      return res.status(400).json({ message: "Valid chapter / region is required" });
    }
    if (!gameId || !mongoose.Types.ObjectId.isValid(gameId)) {
      return res.status(400).json({ message: "Valid sport / game is required" });
    }
    if (!name?.trim()) {
      return res.status(400).json({ message: "Player name is required" });
    }
    if (!membershipNo?.trim()) {
      return res.status(400).json({ message: "ITPI Membership No. is required" });
    }
    if (!dob?.trim()) {
      return res.status(400).json({ message: "Date of birth is required" });
    }
    if (!/^\d{12}$/.test((aadharNo || "").trim())) {
      return res.status(400).json({ message: "Aadhar No. must be 12 digits" });
    }
    if (!mailingAddress?.trim()) {
      return res.status(400).json({ message: "Mailing address is required" });
    }
    if (!/^\d{10}$/.test((mobile || "").trim())) {
      return res.status(400).json({ message: "Mobile No. must be 10 digits" });
    }
    if (!email?.trim()) {
      return res.status(400).json({ message: "Email Id is required" });
    }

    const [gameExists, regionExists] = await Promise.all([
      Game.findById(gameId),
      Region.findById(regionId),
    ]);
    if (!gameExists) return res.status(404).json({ message: "Game not found" });
    if (!regionExists) return res.status(404).json({ message: "Region not found" });

    const photoFile = req.files?.photo?.[0];
    const signFile = req.files?.signature?.[0];
    const [photoUrl, signatureUrl] = await Promise.all([
      photoFile ? uploadToCloudinary(photoFile.buffer) : "",
      signFile ? uploadToCloudinary(signFile.buffer) : "",
    ]);

    const player = await Player.create({
      region: regionId,
      game: gameId,
      name: name.trim(),
      membershipNo: membershipNo.trim(),
      dob: dob.trim(),
      aadharNo: aadharNo.trim(),
      mailingAddress: mailingAddress.trim(),
      mobile: mobile.trim(),
      email: email.trim().toLowerCase(),
      photo: photoUrl,
      playerSignature: signatureUrl,
      chairmanEndorsement: chairmanEndorsement?.trim() || "",
      teamLeader: teamLeaderId,
      addedBy,
    });

    await player.populate(playerPopulate);
    res.status(201).json({ message: "Player added successfully", player });
  } catch (error) {
    console.error("Create player error:", error);
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};

export const getAllPlayers = async (req, res) => {
  try {
    const filter = {};
    const conditions = [];

    if (req.user?.role === "Teamleader") {
      conditions.push({
        $or: [
          { teamLeader: req.user._id },
          { teamLeader: null, addedBy: req.user._id },
        ],
      });
    } else if (req.query.teamLeader && req.query.teamLeader !== "all") {
      if (!mongoose.Types.ObjectId.isValid(req.query.teamLeader)) {
        return res.status(400).json({ message: "Invalid Team Leader ID" });
      }
      conditions.push({
        $or: [
          { teamLeader: req.query.teamLeader },
          { teamLeader: null, addedBy: req.query.teamLeader },
        ],
      });
    }

    if (req.query.game && req.query.game !== "all") {
      if (!mongoose.Types.ObjectId.isValid(req.query.game)) {
        return res.status(400).json({ message: "Invalid game ID" });
      }
      filter.game = req.query.game;
    }

    const search = req.query.search?.trim();
    if (search) {
      const regex = new RegExp(escapeRegex(search), "i");
      const [matchedGames, matchedUsers, matchedRegions] = await Promise.all([
        Game.find({ name: regex }, "_id").lean(),
        User.find({ name: regex }, "_id").lean(),
        Region.find({ name: regex }, "_id").lean(),
      ]);

      conditions.push({
        $or: [
          { name: regex },
          { membershipNo: regex },
          { mobile: regex },
          { email: regex },
          { game: { $in: matchedGames.map((g) => g._id) } },
          { teamLeader: { $in: matchedUsers.map((u) => u._id) } },
          { addedBy: { $in: matchedUsers.map((u) => u._id) } },
          { region: { $in: matchedRegions.map((r) => r._id) } },
        ],
      });
    }

    if (conditions.length > 0) {
      filter.$and = conditions;
    }

    const { items: players, meta } = await runPaginatedQuery(
      Player,
      filter,
      (q) => q.populate(playerPopulate).sort({ createdAt: -1 }),
      req.query
    );
    res.status(200).json({ count: players.length, ...meta, players });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const updatePlayer = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      teamLeader,
      region,
      game,
      name,
      membershipNo,
      dob,
      aadharNo,
      mailingAddress,
      mobile,
      email,
      chairmanEndorsement,
      isActive,
    } = req.body;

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
      if (!name.trim()) return res.status(400).json({ message: "Player name cannot be empty" });
      player.name = name.trim();
    }

    if (req.user.role === "Admin") {
      let leaderUser = null;
      if (teamLeader !== undefined && teamLeader !== "") {
        if (!mongoose.Types.ObjectId.isValid(teamLeader)) {
          return res.status(400).json({ message: "Invalid Team Leader ID" });
        }
        leaderUser = await User.findOne({ _id: teamLeader, role: "Teamleader" });
        if (!leaderUser) {
          return res.status(400).json({ message: "Invalid Team Leader ID" });
        }
        player.teamLeader = teamLeader;
      }

      const resolvedGame = leaderUser?.game || game;
      if (resolvedGame !== undefined) {
        if (!mongoose.Types.ObjectId.isValid(resolvedGame) || !(await Game.findById(resolvedGame))) {
          return res.status(400).json({ message: "Invalid game ID" });
        }
        player.game = resolvedGame;
      }

      const resolvedRegion = leaderUser?.region || region;
      if (resolvedRegion !== undefined && resolvedRegion !== "") {
        if (!mongoose.Types.ObjectId.isValid(resolvedRegion) || !(await Region.findById(resolvedRegion))) {
          return res.status(400).json({ message: "Invalid region ID" });
        }
        player.region = resolvedRegion;
      }
    }

    if (membershipNo !== undefined) player.membershipNo = membershipNo.trim();
    if (dob !== undefined) player.dob = dob.trim();
    if (aadharNo !== undefined) {
      if (aadharNo.trim() && !/^\d{12}$/.test(aadharNo.trim())) {
        return res.status(400).json({ message: "Aadhar No. must be 12 digits" });
      }
      player.aadharNo = aadharNo.trim();
    }
    if (mailingAddress !== undefined) player.mailingAddress = mailingAddress.trim();
    if (mobile !== undefined) {
      if (mobile.trim() && !/^\d{10}$/.test(mobile.trim())) {
        return res.status(400).json({ message: "Mobile No. must be 10 digits" });
      }
      player.mobile = mobile.trim();
    }
    if (email !== undefined) player.email = email.trim().toLowerCase();
    if (chairmanEndorsement !== undefined) {
      player.chairmanEndorsement = chairmanEndorsement.trim();
    }
    if (isActive !== undefined) {
      player.isActive = isActive === true || isActive === "true";
    }

    const photoFile = req.files?.photo?.[0];
    const signFile = req.files?.signature?.[0];
    const [newPhotoUrl, newSignUrl] = await Promise.all([
      photoFile ? uploadToCloudinary(photoFile.buffer) : null,
      signFile ? uploadToCloudinary(signFile.buffer) : null,
    ]);

    if (newPhotoUrl) {
      await deletePlayerAsset(player.photo);
      player.photo = newPhotoUrl;
    }

    if (newSignUrl) {
      await deletePlayerAsset(player.playerSignature);
      player.playerSignature = newSignUrl;
    }

    await player.save();
    await player.populate(playerPopulate);
    res.status(200).json({ message: "Player updated successfully", player });
  } catch (error) {
    console.error("Update player error:", error);
    res.status(500).json({ message: "Internal Server Error", error: error.message });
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

    await Promise.all([
      deletePlayerAsset(player.photo),
      deletePlayerAsset(player.playerSignature),
    ]);
    await player.deleteOne();
    res.status(200).json({ message: "Player deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};
