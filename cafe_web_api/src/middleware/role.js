module.exports = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({ message: "Ban khong co quyen truy cap chuc nang nay." });
  }
  return next();
};
