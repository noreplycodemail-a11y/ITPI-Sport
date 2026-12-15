const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const Admin = require("../models/Admin");

const getJwtSecret = () =>
  process.env.JWT_SECRET || "itpi_sports_meet_2027_lucknow_super_secret_jwt_key";

const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Not authorized. No token provided.",
      });
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Not authorized. Invalid token format.",
      });
    }

    const decoded = jwt.verify(token, getJwtSecret());
    const isDbConnected = mongoose.connection.readyState === 1;

    let admin = null;
    if (isDbConnected && decoded.id && decoded.id !== "env-super-admin") {
      admin = await Admin.findById(decoded.id).select("-password");
    }

    if (isDbConnected && !admin && decoded.email) {
      admin = await Admin.findOne({ email: decoded.email.toLowerCase() }).select("-password");
    }

    if (!admin && decoded.id === "env-super-admin") {
      admin = {
        _id: "env-super-admin",
        name: "TPr. Pushpendra Kumar",
        email: (process.env.ADMIN_EMAIL || "admin.sports27@itpi.org.in").toLowerCase(),
        role: "Super Admin",
      };
    }

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: isDbConnected
          ? "Not authorized. Admin account not found."
          : "Database connection unavailable for token verification.",
      });
    }

    req.admin = admin;
    next();
  } catch (error) {
    const isExpired = error.name === "TokenExpiredError";
    return res.status(401).json({
      success: false,
      message: isExpired
        ? "Session expired. Please log in again."
        : "Not authorized. Invalid token.",
    });
  }
};

module.exports = { protect, getJwtSecret };
