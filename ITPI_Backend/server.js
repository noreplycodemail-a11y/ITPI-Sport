import "dotenv/config";
import express from "express";
import cors from "cors";
import connectDB from "./db.js";

// Import Modular Routes
import authRoutes from "./routes/authRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import registrationRoutes from "./routes/registrationRoutes.js";
import teamLeaderRoutes from "./routes/teamLeaderRoutes.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
connectDB();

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

// Registration Routes (Chapter & Individual)
app.use("/api/registrations", registrationRoutes);

// Team Leader Registration Routes
app.use("/api/team-leaders", teamLeaderRoutes);

// Server Listen
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
