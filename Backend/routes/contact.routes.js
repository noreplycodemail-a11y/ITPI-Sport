import express from "express";
import {
  createContact,
  getAllContacts,
  deleteContact,
} from "../controllers/contact.controller.js";
import authMiddleware, { adminOnly } from "../middleware/auth.middleware.js";

const contactRouter = express.Router();

contactRouter.post("/create", createContact);
contactRouter.get("/get", authMiddleware, adminOnly, getAllContacts);
contactRouter.delete("/delete/:id", authMiddleware, adminOnly, deleteContact);

export default contactRouter;
