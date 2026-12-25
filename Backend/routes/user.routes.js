import express from "express";
import {
  userRegistration,
  userLogin,
  getTeamLeaders,
  verifyUser,
  changePassword,
} from "../controllers/user.controller.js";
import authMiddleware, { adminOnly } from "../middleware/auth.middleware.js";

const userRouter = express.Router();

userRouter.post("/register", userRegistration);
userRouter.post("/login", userLogin);
userRouter.get("/teamleaders", getTeamLeaders);
userRouter.patch("/verify/:userId", authMiddleware, adminOnly, verifyUser);
userRouter.patch("/change-password", authMiddleware, changePassword);

export default userRouter;
