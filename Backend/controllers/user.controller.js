import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import Region from "../models/region.model.js";
import Game from "../models/game.model.js";
import { sendLeaderRegistrationEmail, sendLeaderVerifiedEmail } from "./contactMail.controller.js";
import { runPaginatedQuery } from "../utils/paginate.js";

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const userRegistration = async (req, res) => {
  try {
    const { name, email, password, role, game, region } = req.body;

    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ message: "Name, email and password are required" });
    }

    if (game && !mongoose.Types.ObjectId.isValid(game)) {
      return res.status(400).json({ message: "Invalid game ID" });
    }

    if (region && !mongoose.Types.ObjectId.isValid(region)) {
      return res.status(400).json({ message: "Invalid region ID" });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    let verificationStatus = false;
    if (role === "Admin") {
      verificationStatus = true;
    }

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      role: role || "Teamleader",
      game: game || null,
      region: region || null,
      isVerified: verificationStatus,
    });

    if (user.role === "Teamleader") {
      try {
        const [gameDoc, regionDoc] = await Promise.all([
          game ? Game.findById(game).select("name").lean() : null,
          region ? Region.findById(region).select("name").lean() : null,
        ]);
        await sendLeaderRegistrationEmail({
          name: user.name,
          email: user.email,
          gameName: gameDoc?.name,
          regionName: regionDoc?.name,
        });
        user.registrationMailStatus = "sent";
        user.registrationMailSentAt = new Date();
        user.registrationMailError = "";
      } catch (mailError) {
        console.error("Leader registration email failed:", mailError.message);
        user.registrationMailStatus = "failed";
        user.registrationMailError = mailError.message || "Failed to send email";
      }
      await user.save();
    }

    const userData = user.toObject();
    delete userData.password;

    return res.status(201).json({
      message: "User registered successfully",
      user: userData,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal Server Error", error: error.message });
  }
};

export const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email })
      .select("+password")
      .populate("game", "name");
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    if (user.region && mongoose.Types.ObjectId.isValid(user.region)) {
      await user.populate("region", "name");
    }

    if(user.role === "Teamleader" && !user.isVerified) {
      return res.status(403).json({ message: "Your account is not verified yet. Please contact the admin." });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1h" },
    );

    res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        game: user.game,
        region: user.region,
      },
      token,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal Server Error", error: error.message });
  }
};

export const getTeamLeaders = async (req, res) => {
  try {
    const filter = { role: "Teamleader" };
    const search = req.query.search?.trim();

    if (req.query.game && req.query.game !== "all") {
      if (!mongoose.Types.ObjectId.isValid(req.query.game)) {
        return res.status(400).json({ message: "Invalid game ID" });
      }
      filter.game = req.query.game;
    }

    if (search) {
      const regex = new RegExp(escapeRegex(search), "i");
      const [matchedGames, matchedRegions] = await Promise.all([
        Game.find({ name: regex }, "_id").lean(),
        Region.find({ name: regex }, "_id").lean(),
      ]);

      filter.$or = [
        { name: regex },
        { email: regex },
        { game: { $in: matchedGames.map((g) => g._id) } },
        { region: { $in: matchedRegions.map((r) => r._id) } },
      ];
    }

    const { items: rawLeaders, meta } = await runPaginatedQuery(
      User,
      filter,
      (q) => q.populate("game", "name").sort({ createdAt: -1 }).lean(),
      req.query
    );

    const regionIds = [
      ...new Set(
        rawLeaders
          .map((l) => l.region)
          .filter((r) => r && mongoose.Types.ObjectId.isValid(String(r)))
          .map(String)
      ),
    ];

    const regionDocs = regionIds.length
      ? await Region.find({ _id: { $in: regionIds } }, "name").lean()
      : [];
    const regionMap = new Map(regionDocs.map((r) => [String(r._id), r]));

    const leaders = rawLeaders.map((l) => {
      const key = l.region ? String(l.region) : "";
      if (regionMap.has(key)) {
        return { ...l, region: regionMap.get(key) };
      }
      return l;
    });

    res.status(200).json({
      count: leaders.length,
      ...meta,
      leaders,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal Server Error", error: error.message });
  }
};




export const verifyUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const admin = req.user;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: "Invalid user ID" });
    }

    if (!admin || admin.role !== "Admin") {
      return res.status(403).json({
        message: "You are not authorized to verify users",
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.isVerified = !user.isVerified;
    await user.save();

    if (user.isVerified) {
      try {
        await sendLeaderVerifiedEmail({ name: user.name, email: user.email });
      } catch (mailError) {
        console.error("Leader verification email failed:", mailError.message);
      }
    }

    return res.status(200).json({
      message: `User verification status updated to ${user.isVerified}`,
      isVerified: user.isVerified,
    });

  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

export const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res
        .status(400)
        .json({ message: "Current password and new password are required" });
    }

    if (String(newPassword).length < 6) {
      return res
        .status(400)
        .json({ message: "New password must be at least 6 characters" });
    }

    const user = await User.findById(req.user?._id).select("+password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Current password is incorrect" });
    }

    if (currentPassword === newPassword) {
      return res
        .status(400)
        .json({ message: "New password must be different from current password" });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    return res.status(200).json({ message: "Password changed successfully" });
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};


