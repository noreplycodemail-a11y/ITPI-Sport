require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

// Import Modular Routes
const authRoutes = require("./routes/authRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch((error) => console.log("MongoDB Error:", error.message));

// Health / Test API
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "ITPI Backend Running Successfully",
  });
});

// Admin Auth Routes (Login & Generate ID/Password)
app.use("/api/admin", authRoutes);

// Server Listen
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
