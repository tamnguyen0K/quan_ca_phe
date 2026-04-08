const jwt = require("jsonwebtoken");
const jwtSecret = process.env.JWT_SECRET || "dev_jwt_secret";
module.exports = (req, res, next) => {
  const token = (req.headers.authorization || "").replace("Bearer ", "");
  if (!token) return res.status(401).json({ message: "Vui long dang nhap." });
  try {
    req.user = jwt.verify(token, jwtSecret);
    return next();
  } catch {
    return res.status(401).json({ message: "Phien dang nhap khong hop le." });
  }
};
