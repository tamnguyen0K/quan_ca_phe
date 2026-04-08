const mongoose = require("mongoose");
const menuSchema = new mongoose.Schema({
  tenMon: { type: String, required: true },
  gia: { type: Number, required: true },
  moTa: { type: String, required: true },
  loai: { type: String, enum: ["Coffee", "Tea", "Pastries", "Desserts"], required: true },
  hinhAnh: { type: String, required: true }
}, { timestamps: true });
module.exports = mongoose.model("Mon", menuSchema);
