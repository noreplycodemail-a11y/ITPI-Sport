const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const Admin = require("../models/Admin");
const { getJwtSecret } = require("../middleware/authMiddleware");

const generateToken = (admin) => {
  return jwt.sign(
    {
      id: admin._id ? String(admin._id) : "env-super-admin",
      email: admin.email,
      role: admin.role,
    },
    getJwtSecret(),
    {
      expiresIn: process.env.JWT_EXPIRES_IN || "7d",
    }
  );
};

const formatAdminUser = (admin) => ({
  id: admin._id || "env-super-admin",
  name: admin.name,
  email: admin.email,
  role: admin.role,
  badge: admin.role || "Secretariat Admin",
});

// @desc    Create/Register a new Admin Login ID & Password (bcrypt hashed)
// @route   POST /api/admin/register
// @access  Private (Protected by JWT)
const registerAdmin = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide name, email, and password",
      });
    }

    if (String(password).length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters",
      });
    }

    const cleanEmail = email.toLowerCase().trim();
    const existingAdmin = await Admin.findOne({ email: cleanEmail });

    if (existingAdmin) {
      return res.status(400).json({
        success: false,
        message: "An admin with this email already exists",
      });
    }

    const admin = new Admin({
      name: name.trim(),
      email: cleanEmail,
      password,
      role: role || "Secretariat Admin",
    });

    await admin.save();

    const token = generateToken(admin);

    return res.status(201).json({
      success: true,
      message: "Admin account created successfully",
      token,
      user: formatAdminUser(admin),
    });
  } catch (error) {
    console.error("Register Admin Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Server error creating admin",
    });
  }
};

// @desc    Admin Login (verifies bcrypt password and issues JWT)
// @route   POST /api/admin/login
// @access  Public
const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide both email and password",
      });
    }

    const cleanEmail = email.toLowerCase().trim();
    const isDbConnected = mongoose.connection.readyState === 1;

    // 1. Check in MongoDB database when connected
    let admin = null;
    if (isDbConnected) {
      admin = await Admin.findOne({ email: cleanEmail }).select("+password");
    }

    if (admin) {
      const isMatch = await admin.comparePassword(password);
      if (!isMatch) {
        return res.status(401).json({
          success: false,
          message: "Invalid email or password",
        });
      }

      // Upgrade any legacy plaintext record to a bcrypt hash on login
      if (!admin.hasHashedPassword()) {
        admin.password = password;
        await admin.save();
      }

      const token = generateToken(admin);

      return res.status(200).json({
        success: true,
        message: "Login successful",
        token,
        user: formatAdminUser(admin),
      });
    }

    // 2. Fallback: Check .env for default Super Admin bootstrap
    const envEmail = (process.env.ADMIN_EMAIL || "admin.sports27@itpi.org.in")
      .toLowerCase()
      .trim();
    const envPassword = process.env.ADMIN_PASSWORD || "sports2027lucknow";

    if (cleanEmail === envEmail && password === envPassword) {
      let createdAdmin = null;
      if (isDbConnected) {
        try {
          createdAdmin = await Admin.create({
            name: "TPr. Pushpendra Kumar",
            email: envEmail,
            password: envPassword,
            role: "Super Admin",
          });
        } catch (createErr) {
          // If duplicate or transient DB error, fetch existing or fall back cleanly
          if (createErr.code === 11000) {
            createdAdmin = await Admin.findOne({ email: envEmail });
          } else {
            console.error("Bootstrap Admin Create Warning:", createErr.message);
          }
        }
      }

      const userPayload = createdAdmin || {
        _id: "env-super-admin",
        name: "TPr. Pushpendra Kumar",
        email: envEmail,
        role: "Super Admin",
      };

      const token = generateToken(userPayload);

      return res.status(200).json({
        success: true,
        message: "Login successful (Super Admin)",
        token,
        user: formatAdminUser(userPayload),
      });
    }

    if (!isDbConnected) {
      return res.status(503).json({
        success: false,
        message: "Database connection unavailable. Please check MongoDB connection.",
      });
    }

    return res.status(401).json({
      success: false,
      message: "Invalid email or password",
    });
  } catch (error) {
    console.error("Login Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error during login",
    });
  }
};

// @desc    Get current authenticated Admin from verified JWT
// @route   GET /api/admin/me
// @access  Private
const getMe = async (req, res) => {
  return res.status(200).json({
    success: true,
    user: formatAdminUser(req.admin),
  });
};

// @desc    Get all registered Admins (without password)
// @route   GET /api/admin/all
// @access  Private
const getAllAdmins = async (req, res) => {
  try {
    const admins = await Admin.find().select("-password").sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: admins.length,
      data: admins,
    });
  } catch (error) {
    console.error("Fetch Admins Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error fetching admins",
    });
  }
};

module.exports = {
  registerAdmin,
  loginAdmin,
  getMe,
  getAllAdmins,
};
