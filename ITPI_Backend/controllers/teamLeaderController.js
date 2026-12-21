import mongoose from "mongoose";
import TeamLeader from "../models/TeamLeader.js";

// Register a new Team Leader (Public)
export const registerTeamLeader = async (req, res) => {
  try {
    const { name, email, password, tournament, region } = req.body;

    if (!name || !email || !password || !tournament || !region) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const cleanEmail = String(email).toLowerCase().trim();
    const existing = await TeamLeader.findOne({ email: cleanEmail });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: "This email is already registered",
      });
    }

    const leader = await TeamLeader.create({
      name: String(name).trim(),
      email: cleanEmail,
      password: String(password),
      tournament: String(tournament).trim(),
      region: String(region).trim(),
    });

    return res.status(201).json({
      success: true,
      message: "Team Leader registered successfully",
      data: {
        id: leader._id,
        name: leader.name,
        email: leader.email,
        tournament: leader.tournament,
        region: leader.region,
        createdAt: leader.createdAt,
      },
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const firstMsg = Object.values(error.errors)[0]?.message || "Invalid input";
      return res.status(400).json({
        success: false,
        message: firstMsg,
      });
    }
    return res.status(500).json({
      success: false,
      message: "Server error during registration",
    });
  }
};

// Get all Team Leaders (Protected Admin)
export const getAllTeamLeaders = async (req, res) => {
  try {
    const leaders = await TeamLeader.find().sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: leaders.length,
      data: leaders,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error fetching team leaders",
    });
  }
};

// Delete Team Leader by ID (Protected Admin)
export const deleteTeamLeader = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ID",
      });
    }

    const deleted = await TeamLeader.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Team leader not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Team leader deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error deleting team leader",
    });
  }
};
