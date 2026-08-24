const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema(
  {
    item: { type: mongoose.Schema.Types.ObjectId, ref: "Item" },
    sender: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    receiver: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    text: { type: String, required: true },
    type: { type: String, enum: ["text", "offer"], default: "text" },
    offerAmount: { type: Number },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Message", messageSchema);