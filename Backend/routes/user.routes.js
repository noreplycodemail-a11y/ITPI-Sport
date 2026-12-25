import express from "express";
import {
  userRegistration,
  userLogin,
  getTeamLeaders,
  verifyUser,
} from "../controllers/user.controller.js";
import authMiddleware, { adminOnly } from "../middleware/auth.middleware.js";

const userRouter = express.Router();

userRouter.post("/register", userRegistration);
userRouter.post("/login", userLogin);
userRouter.get("/teamleaders", getTeamLeaders);
userRouter.patch("/verify/:userId", authMiddleware, adminOnly, verifyUser);

export default userRouter;
