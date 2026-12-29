import mongoose from "mongoose";
import Region from "../models/region.model.js";
import { runPaginatedQuery } from "../utils/paginate.js";

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const createRegion = async (req, res) => {
  try {
    const { regionId, name, code, representative, role, isHost, isActive } = req.body;
    if (!regionId || !regionId.trim()) {
      return res.status(400).json({ message: "Region ID is required" });
    }
    if (!name || !name.trim()) {
      return res.status(400).json({ message: "Region name is required" });
    }

    const trimmedRegionId = regionId.trim().toUpperCase();
    const trimmedName = name.trim();
    const trimmedCode = code?.trim() || "";

    const existingRegionId = await Region.findOne({ regionId: trimmedRegionId });
    if (existingRegionId) {
      return res.status(400).json({ message: "Region ID already exists" });
    }

    const existing = await Region.findOne({
      name: { $regex: `^${trimmedName}$`, $options: "i" },
    });
    if (existing) {
      return res.status(400).json({ message: "Region already exists" });
    }

    if (trimmedCode) {
      const existingCode = await Region.findOne({
        code: { $regex: `^${trimmedCode}$`, $options: "i" },
      });
      if (existingCode) {
        return res.status(400).json({ message: "Region code already exists" });
      }
    }

    const region = await Region.create({
      regionId: trimmedRegionId,
      name: trimmedName,
      code: trimmedCode,
      representative: representative?.trim() || "",
      role: role?.trim() || "",
      isHost: Boolean(isHost),
      isActive: isActive === undefined ? true : Boolean(isActive),
      addedBy: req.user?._id || null,
    });

    res.status(201).json({ message: "Region created successfully", region });
  } catch (error) {
    console.error("Create region error:", error);
    if (error.code === 11000) {
      return res.status(400).json({ message: "Region ID, name or code already exists" });
    }
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};

export const getAllRegions = async (req, res) => {
  try {
    const filter = {};
    if (req.query.active === "true") filter.isActive = true;
    if (req.query.active === "false") filter.isActive = false;

    const search = req.query.search?.trim();
    if (search) {
      const regex = new RegExp(escapeRegex(search), "i");
      filter.$or = [{ name: regex }, { code: regex }, { regionId: regex }];
    }

    const { items: regions, meta } = await runPaginatedQuery(
      Region,
      filter,
      (q) => q.populate("addedBy", "name email role").sort({ isHost: -1, createdAt: 1 }),
      req.query
    );

    res.status(200).json({ count: regions.length, ...meta, regions });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const updateRegion = async (req, res) => {
  try {
    const { id } = req.params;
    const { regionId, name, code, representative, role, isHost, isActive } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid region ID" });
    }

    const region = await Region.findById(id);
    if (!region) {
      return res.status(404).json({ message: "Region not found" });
    }

    if (regionId !== undefined) {
      if (!regionId.trim()) {
        return res.status(400).json({ message: "Region ID cannot be empty" });
      }
      const trimmedRegionId = regionId.trim().toUpperCase();
      const duplicateId = await Region.findOne({
        regionId: trimmedRegionId,
        _id: { $ne: id },
      });
      if (duplicateId) {
        return res.status(400).json({ message: "Region ID already exists" });
      }
      region.regionId = trimmedRegionId;
    }

    if (name !== undefined) {
      if (!name.trim()) {
        return res.status(400).json({ message: "Region name cannot be empty" });
      }
      const duplicate = await Region.findOne({
        name: { $regex: `^${name.trim()}$`, $options: "i" },
        _id: { $ne: id },
      });
      if (duplicate) {
        return res.status(400).json({ message: "Region name already exists" });
      }
      region.name = name.trim();
    }

    if (code !== undefined) region.code = code.trim();
    if (representative !== undefined) region.representative = representative.trim();
    if (role !== undefined) region.role = role.trim();
    if (isHost !== undefined) region.isHost = Boolean(isHost);
    if (isActive !== undefined) region.isActive = Boolean(isActive);

    await region.save();
    res.status(200).json({ message: "Region updated successfully", region });
  } catch (error) {
    console.error("Update region error:", error);
    if (error.code === 11000) {
      return res.status(400).json({ message: "Region code already exists" });
    }
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};

export const deleteRegion = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid region ID" });
    }

    const region = await Region.findByIdAndDelete(id);
    if (!region) {
      return res.status(404).json({ message: "Region not found" });
    }

    res.status(200).json({ message: "Region deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};
