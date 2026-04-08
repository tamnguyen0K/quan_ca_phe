const bcrypt = require("bcryptjs");
const { readList, writeList, taoId } = require("./txtStore");

module.exports = async function seedAdmin() {
  const email = process.env.ADMIN_EMAIL;
  const matKhau = process.env.ADMIN_PASSWORD;
  const ten = process.env.ADMIN_NAME || "Admin Cafe";
  if (!email || !matKhau) return;

  const users = await readList("users.txt");
  const exists = users.find((u) => u.email.toLowerCase() === String(email).toLowerCase());
  if (exists) return;

  const hash = await bcrypt.hash(matKhau, 10);
  users.push({ _id: taoId("usr"), ten, email, matKhau: hash, role: "admin" });
  await writeList("users.txt", users);
};
