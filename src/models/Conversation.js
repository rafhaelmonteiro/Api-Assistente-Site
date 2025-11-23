// src/models/Conversation.js
const mongoose = require("mongoose");

const ConversationSchema = new mongoose.Schema(
  {
    phone: { type: String, required: true, index: true }, // número do cliente
    lastMessageAt: { type: Date, default: Date.now },
    status: { type: String, enum: ["open", "closed"], default: "open" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Conversation", ConversationSchema);
