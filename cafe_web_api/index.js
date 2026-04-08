const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const fs = require("fs");
const authRoutes = require("./src/routes/auth.routes");
const menuRoutes = require("./src/routes/menu.routes");
const cartRoutes = require("./src/routes/cart.routes");
const seedAdmin = require("./src/utils/seedAdmin");

dotenv.config();
const app = express();
const uploadDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(uploadDir));

app.get("/api/health", (req, res) => res.json({ ok: true }));
app.use("/api/auth", authRoutes);
app.use("/api/menu", menuRoutes);
app.use("/api/cart", cartRoutes);

app.use((err, req, res, next) => {
  const code = err.status || 500;
  res.status(code).json({ message: err.message || "Da co loi he thong." });
});

const port = process.env.PORT || 5000;
seedAdmin()
  .then(() => {
    app.listen(port, () => console.log(`API running at ${port}`));
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
