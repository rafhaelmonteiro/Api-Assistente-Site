// src/models/ServicePrice.js
const mongoose = require("mongoose");

const ServicePriceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },            // Ex: Higienização de Coifa
    description: String,
    basePrice: Number,                                 // Ex: 350
    unit: String,                                      // Ex: "por coifa", "por metro de duto"
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("ServicePrice", ServicePriceSchema);
