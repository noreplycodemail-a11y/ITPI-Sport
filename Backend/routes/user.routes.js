import express from "express";
import {
  userRegistration,
  userLogin,
  getTeamLeaders,
} from "../controllers/user.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const userRouter = express.Router();

userRouter.post("/register", userRegistration);
userRouter.post("/login", userLogin);
userRouter.get("/teamleaders", getTeamLeaders);

export default userRouter;
