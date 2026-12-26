import express from "express";
import {
  createRegion,
  getAllRegions,
  updateRegion,
  deleteRegion,
} from "../controllers/region.controller.js";
import authMiddleware, { adminOnly } from "../middleware/auth.middleware.js";

const regionRouter = express.Router();

regionRouter.post("/create", authMiddleware, adminOnly, createRegion);
regionRouter.get("/get", getAllRegions);
regionRouter.get("/getForWebsite", getAllRegions);
regionRouter.put("/update/:id", authMiddleware, adminOnly, updateRegion);
regionRouter.delete("/delete/:id", authMiddleware, adminOnly, deleteRegion);

export default regionRouter;
