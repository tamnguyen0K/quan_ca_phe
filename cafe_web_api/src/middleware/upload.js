const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, "../../uploads")),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname || "").toLowerCase();
    cb(null, `img_${Date.now()}_${Math.random().toString(36).slice(2, 8)}${ext || ".jpg"}`);
  },
});

const fileFilter = (req, file, cb) => {
  if (!file.mimetype.startsWith("image/")) {
    return cb(new Error("Chi chap nhan file anh."));
  }
  return cb(null, true);
};

module.exports = multer({ storage, fileFilter });
