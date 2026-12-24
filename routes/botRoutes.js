import {Router} from 'express';
import { createBot, deleteBot, getBot, listBots } from '../controllers/botController.js';
import { requireAuth } from '../middlewares/auth.js';

const botRouter = Router();

botRouter.use(requireAuth); // Ensure all routes require authentication


botRouter.get("/", listBots);
botRouter.get("/:id", getBot);
botRouter.post("/", createBot);
botRouter.delete("/:id", deleteBot);

export default botRouter;
