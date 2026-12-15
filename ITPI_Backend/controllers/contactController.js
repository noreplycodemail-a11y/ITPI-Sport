import mongoose from "mongoose";
import ContactEnquiry from "../models/ContactEnquiry.js";

// Create a new contact enquiry (Public)
export const createEnquiry = async (req, res) => {
  try {
    const { fullName, email, phone, queryTopic, message } = req.body;

    if (!fullName || !email) {
      return res.status(400).json({
        success: false,
        message: "Full name and email are required",
      });
    }

    const enquiry = await ContactEnquiry.create({
      fullName: String(fullName).trim(),
      email: String(email).toLowerCase().trim(),
      phone: phone ? String(phone).trim() : "",
      queryTopic: queryTopic || "General Inquiry",
      message: message ? String(message).trim() : "",
    });

    return res.status(201).json({
      success: true,
      message: "Enquiry submitted successfully",
      data: enquiry,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const firstMsg = Object.values(error.errors)[0]?.message || "Invalid input";
      return res.status(400).json({
        success: false,
        message: firstMsg,
      });
    }
    return res.status(500).json({
      success: false,
      message: "Server error submitting enquiry",
    });
  }
};

// Get all contact enquiries (Protected Admin)
export const getAllEnquiries = async (req, res) => {
  try {
    const enquiries = await ContactEnquiry.find().sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: enquiries.length,
      data: enquiries,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error fetching enquiries",
    });
  }
};

// Delete a contact enquiry by ID (Protected Admin)
export const deleteEnquiry = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid enquiry ID",
      });
    }

    const deleted = await ContactEnquiry.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Enquiry not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Enquiry deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error deleting enquiry",
    });
  }
};
