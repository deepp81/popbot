import { Bot } from "../models/Bot.model.js";
import { ChatSession } from "../models/ChatSession.model.js";

// List all bots for the authenticated user
export async function listBots(req, res) {
  res.json({
    bots: await Bot.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .lean(),
  });
}


// Get a specific bot by ID for the authenticated user
export async function getBot(req, res) {
  const bot = await Bot.findOne({
    userId: req.user._id,
    _id: req.params.id,
  }).lean();
  if (!bot) {
    return res.status(404).json({ error: "Bot not found" });
  }
  res.json({ bot });
}


// Create a new bot for the authenticated user
export async function createBot(req, res) {
  const {userId, ...body} = req.body;
  const bot = await Bot.create({ ...body, userId: req.user._id });
  res.status(201).json({ bot });
}


// Delete a bot by ID for the authenticated user
export async function deleteBot(req, res) {

  await ChatSession.deleteMany({ botId: req.params.id, userId: req.user._id });

  const deleted = await Bot.findOneAndDelete({
    userId: req.user._id,
    _id: req.params.id,
  });

    if (!deleted) {
    return res.status(404).json({ error: "Bot not found" });
    }

    res.json({ok: true});
}
