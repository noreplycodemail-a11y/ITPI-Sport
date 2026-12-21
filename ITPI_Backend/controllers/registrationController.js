import mongoose from "mongoose";
import ChapterNomination from "../models/ChapterNomination.js";
import IndividualDelegate from "../models/IndividualDelegate.js";

const handleValidationOrServerError = (res, error, fallbackMsg) => {
  if (error.name === "ValidationError") {
    const firstMsg = Object.values(error.errors)[0]?.message || "Invalid input";
    return res.status(400).json({ success: false, message: firstMsg });
  }
  return res.status(500).json({ success: false, message: fallbackMsg });
};

const deleteById = (Model, label) => async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: `Invalid ${label} ID` });
    }
    const deleted = await Model.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: `${label} not found` });
    }
    return res.status(200).json({ success: true, message: `${label} deleted successfully` });
  } catch (error) {
    return res.status(500).json({ success: false, message: `Server error deleting ${label}` });
  }
};

// Chapter Nominations
export const createChapterNomination = async (req, res) => {
  try {
    const doc = await ChapterNomination.create(req.body);
    return res.status(201).json({
      success: true,
      message: "Chapter nomination submitted successfully",
      data: doc,
    });
  } catch (error) {
    return handleValidationOrServerError(res, error, "Server error submitting chapter nomination");
  }
};

export const getChapterNominations = async (req, res) => {
  try {
    const list = await ChapterNomination.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, count: list.length, data: list });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Server error fetching chapter nominations" });
  }
};

export const deleteChapterNomination = deleteById(ChapterNomination, "nomination");

// Individual Delegates
export const createIndividualDelegate = async (req, res) => {
  try {
    const { participationRole, selectedSports } = req.body;
    if (
      (participationRole || "playing") === "playing" &&
      (!Array.isArray(selectedSports) || selectedSports.length === 0)
    ) {
      return res.status(400).json({
        success: false,
        message: "Playing athletes must select at least 1 sport discipline",
      });
    }

    const doc = await IndividualDelegate.create(req.body);
    return res.status(201).json({
      success: true,
      message: "Delegate registration submitted successfully",
      data: doc,
    });
  } catch (error) {
    return handleValidationOrServerError(res, error, "Server error submitting delegate registration");
  }
};

export const getIndividualDelegates = async (req, res) => {
  try {
    const list = await IndividualDelegate.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, count: list.length, data: list });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Server error fetching delegates" });
  }
};

export const deleteIndividualDelegate = deleteById(IndividualDelegate, "delegate");
