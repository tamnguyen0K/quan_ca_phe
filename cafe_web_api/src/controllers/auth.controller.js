const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { readList, writeList, taoId } = require("../utils/txtStore");
const jwtSecret = process.env.JWT_SECRET || "dev_jwt_secret";

exports.register = async (req, res, next) => {
  try {
    const { ten, email, matKhau } = req.body;
    if (!ten || !email || !matKhau) return res.status(400).json({ message: "Vui long nhap du thong tin." });

    const users = await readList("users.txt");
    const exists = users.find((u) => u.email.toLowerCase() === String(email).toLowerCase());
    if (exists) return res.status(400).json({ message: "Email da duoc su dung." });

    const hash = await bcrypt.hash(matKhau, 10);
    users.push({ _id: taoId("usr"), ten, email, matKhau: hash, role: "user" });
    await writeList("users.txt", users);

    return res.status(201).json({ message: "Dang ky thanh cong." });
  } catch (e) {
    return next(e);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, matKhau } = req.body;
    const users = await readList("users.txt");
    const user = users.find((u) => u.email.toLowerCase() === String(email).toLowerCase());
    if (!user) return res.status(400).json({ message: "Thong tin dang nhap khong dung." });

    const ok = await bcrypt.compare(matKhau, user.matKhau);
    if (!ok) return res.status(400).json({ message: "Thong tin dang nhap khong dung." });

    const token = jwt.sign({ id: user._id, role: user.role, email: user.email }, jwtSecret, { expiresIn: "7d" });
    return res.json({ token, user: { id: user._id, ten: user.ten, email: user.email, role: user.role } });
  } catch (e) {
    return next(e);
  }
};
