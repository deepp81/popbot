import { Router } from "express";
import {
  signup,
  login,
  logout,
  getProfile,
} from "../controllers/authController.js";
import { requireAuth } from "../middlewares/auth.js";

const authRouter = Router();

authRouter.post("/signup", signup);
authRouter.post("/login", login);
authRouter.post("/logout", logout);
authRouter.get("/profile", requireAuth, getProfile);

export default authRouter;
