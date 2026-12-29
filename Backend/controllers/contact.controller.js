import mongoose from "mongoose";
import Contact from "../models/contact.model.js";
import { sendContactSuccessEmail } from "./contactMail.controller.js";
import { runPaginatedQuery } from "../utils/paginate.js";

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const TOPIC_MATCHERS = {
  "Sports Rules & Discipline Regulations": /Rule|Eligib/i,
  "Accommodation & Hotel Bookings": /Accommod|Hotel/i,
  "Airport / Station Transit Assistance": /Transit|Airport|Travel/i,
  "Sponsorship & Exhibition Stalls": /Sponsor|Partner/i,
  "Registration Help": /Regist/i,
};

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

    try {
      await sendContactSuccessEmail(contact);
    } catch (mailError) {
      console.error("Contact email failed:", mailError.message);
    }

    res.status(201).json({ message: "Enquiry submitted successfully", contact });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const getAllContacts = async (req, res) => {
  try {
    const filter = {};
    const topic = req.query.topic?.trim();
    const search = req.query.search?.trim();

    if (topic && topic !== "All Categories" && topic !== "all") {
      filter.queryTopic = TOPIC_MATCHERS[topic]
        ? TOPIC_MATCHERS[topic]
        : new RegExp(`^${escapeRegex(topic)}$`, "i");
    }

    if (search) {
      const regex = new RegExp(escapeRegex(search), "i");
      filter.$or = [
        { name: regex },
        { email: regex },
        { number: regex },
        { queryTopic: regex },
        { message: regex },
      ];
    }

    const [{ items: contacts, meta }, phoneCount] = await Promise.all([
      runPaginatedQuery(
        Contact,
        filter,
        (q) => q.sort({ createdAt: -1 }),
        req.query
      ),
      Contact.countDocuments({
        ...filter,
        number: { $exists: true, $nin: ["", null] },
      }),
    ]);

    res.status(200).json({ count: contacts.length, ...meta, phoneCount, contacts });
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
