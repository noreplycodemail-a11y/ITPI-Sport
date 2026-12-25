import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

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

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    let verificationStatus = false;
    if (role === "Admin") {
      verificationStatus = true;
    }

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role || "Teamleader",
      game: game || null,
      region,
      isVerified: verificationStatus,
    });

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

    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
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
        // region: user.region,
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
    const leaders = await User.find({ role: "Teamleader" })
      .populate("game", "name")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: leaders.length,
      leaders,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal Server Error", error: error.message });
  }
};

export const verifyUser = async (req, res) =>  {
  try {

    // admin , team leader ko isVerified true krega
    // iske liye patch api bnana hai
  }catch (error) {
    res
      .status(500)
      .json({ message: "Internal Server Error", error: error.message });
  }
}