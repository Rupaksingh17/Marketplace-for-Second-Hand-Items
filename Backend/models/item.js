const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    condition: { type: String, enum: ["Like new", "Good", "Fair", "For parts"], default: "Good" },
    images: [{ type: String }],
    location: { type: String },
    lat: { type: Number },
    lng: { type: Number },
    seller: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    status: { type: String, enum: ["available", "sold"], default: "available" },
    allowPickup: { type: Boolean, default: true },
    allowDelivery: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Item", itemSchema);