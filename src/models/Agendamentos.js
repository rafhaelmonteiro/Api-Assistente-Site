const mongoose = require("mongoose");

const AgendamentosSchema = new mongoose.Schema(
  {
    conversation: { type: mongoose.Schema.Types.ObjectId, ref: "Conversation" },
    customerName: { type: String, required: true },
    phone: { type: String, required: true },
    company: String,
    address: { type: String, required: true },
    date: { type: String, required: true },
    timeSlot: { type: String, required: true },
    service: { type: String, required: true },
    notes: String,

    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled"],
      default: "pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Agendamentos", AgendamentosSchema);
