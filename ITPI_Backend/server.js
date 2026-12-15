import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";

// Import Modular Routes
import authRoutes from "./routes/authRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";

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

// Contact Enquiries Routes
app.use("/api/contact", contactRoutes);

// Server Listen
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
