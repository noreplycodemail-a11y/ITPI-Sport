import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import connectDB from "./config/db.js";
import userRoutes from "./routes/user.routes.js";
import gameRoutes from "./routes/game.routes.js";
import playerRoutes from "./routes/player.routes.js";
import contactRoutes from "./routes/contact.routes.js";
import regionRoutes from "./routes/region.routes.js";

dotenv.config();

const app = express();

connectDB();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.use("/api/users", userRoutes)
app.use("/api/games", gameRoutes)
app.use("/api/players", playerRoutes);
app.use("/api/contacts", contactRoutes);
app.use("/api/regions", regionRoutes);


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});