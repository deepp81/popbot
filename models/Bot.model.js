import mongoose from "mongoose";

const botSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
      maxLength: 100,
    },
    description: {
      type: String,
      default: "",
      trim: true,
      maxLength: 500,
    },
    instructions: {
      type: String,
      default: "",
      maxLength: 6000,
    },
    avatar: {
      type: String,
      default: "/character_1.png",
    },
    enableTools: {
      webSearch: {
        type: Boolean,
        default: true,
      },
      browserAutomation: {
        type: Boolean,
        default: false,
      },
      apiRequest: {
        type: Boolean,
        default: false,
      },
      reportGeneration: {
        type: Boolean,
        default: true,
      },
      imageGeneration: {
        type: Boolean,
        default: false,
      },
    },
  },
  { timestamps: true }
);

botSchema.index({userId: 1, createdAt: -1}); // Compound index for userId and createdAt

export const Bot = mongoose.model("Bot", botSchema);
