import { FileRecord } from "../models/FileRecord.model.js";

export async function listFiles(req, res) {
    const filter = { userId: req.user._id };
    // Implementation for listing files
    if(req.query?.format && req.query.format !== 'all') filter.format = String(req.query.format).toLowerCase();
    const files = await FileRecord.find(filter).select("-data").sort({ createdAt: -1 }).limit(200).populate('taskId', 'title').populate('botId', 'name').lean();
    res.json({ files });
}

export async function downloadFile(req, res) {

}

export async function deleteFile(req, res) {

}
