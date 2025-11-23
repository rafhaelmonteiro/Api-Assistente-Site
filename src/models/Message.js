// src/models/Message.js
const mongoose = require("mongoose");

const MessageSchema = new mongoose.Schema(
  {
    conversation: { type: mongoose.Schema.Types.ObjectId, ref: "Conversation", required: true },
    from: { type: String, enum: ["user", "bot"], required: true },
    phone: String,          // número do cliente
    text: String,
    raw: Object,            // payload bruto do WhatsApp ou do LLM (se quiser)
  },
  { timestamps: true }
);

module.exports = mongoose.model("Message", MessageSchema);
