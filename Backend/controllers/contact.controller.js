import mongoose from "mongoose";
import Contact from "../models/contact.model.js";

export const createContact = async (req, res) => {
  try {
    const { name, email, number, queryTopic, message } = req.body;

    if (!name?.trim() || !email?.trim()) {
      return res.status(400).json({ message: "Name and email are required" });
    }
// dffdfd
    const contact = await Contact.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      number: number?.trim() || "",
      queryTopic: queryTopic?.trim() || "General Inquiry",
      message: message?.trim() || "",
    });

    res.status(201).json({ message: "Enquiry submitted successfully", contact });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const getAllContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json({ count: contacts.length, contacts });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const deleteContact = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid contact ID" });
    }

    const contact = await Contact.findByIdAndDelete(id);
    if (!contact) {
      return res.status(404).json({ message: "Contact not found" });
    }

    res.status(200).json({ message: "Contact deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};
