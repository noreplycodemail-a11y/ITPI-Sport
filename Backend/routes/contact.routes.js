import express from "express";
import {
  createContact,
  getAllContacts,
  deleteContact,
} from "../controllers/contact.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const contactRouter = express.Router();

contactRouter.post("/create", createContact);
contactRouter.get("/get", authMiddleware, getAllContacts);
contactRouter.delete("/delete/:id", authMiddleware, deleteContact);

export default contactRouter;
