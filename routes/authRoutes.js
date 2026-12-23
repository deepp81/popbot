import { Router } from "express";
import {
  signup,
  login,
  logout,
  getProfile,
} from "../controllers/authController.js";
import { requireAuth } from "../middlewares/auth";

const authRouter = Router();

authRouter.post("/signup", signup);
authRouter.post("/login", login);
authRouter.post("/logout", requireAuth, logout);
authRouter.get("/profile", getProfile);

export default authRouter;
