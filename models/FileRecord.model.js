import mongoose from "mongoose";

const fileRecordSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    taskId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Task",
      default: null,
      index: true,
    },
    botId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Bot",
      default: null,
    },
    originalName: {
      type: String,
      required: true,
    },
    mineType: {
      type: String,
      required: true,
    },
    format: {
      type: String,
      required: true,
    },
    size: {
      type: Number,
      required: true,
    },
    data: {
      type: Buffer,
      required: true,
      select: false, // Exclude from query results by default
    },
  },
  { timestamps: true }
);

fileRecordSchema.index({ userId: 1, createdAt: -1 }); // Compound index for userId and createdAt

export const FileRecord = mongoose.model("FileRecord", fileRecordSchema);
