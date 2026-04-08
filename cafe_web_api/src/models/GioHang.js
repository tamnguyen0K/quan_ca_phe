const mongoose = require("mongoose");
const itemSchema = new mongoose.Schema({
  monId: { type: mongoose.Schema.Types.ObjectId, ref: "Mon", required: true },
  tenMon: String,
  gia: Number,
  hinhAnh: String,
  soLuong: { type: Number, default: 1 }
}, { _id: false });
const cartSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "NguoiDung", unique: true },
  items: [itemSchema]
}, { timestamps: true });
module.exports = mongoose.model("GioHang", cartSchema);
