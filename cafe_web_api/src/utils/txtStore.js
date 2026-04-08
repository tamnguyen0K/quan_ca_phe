const fs = require("fs/promises");
const path = require("path");

const dataDir = path.join(__dirname, "../../data");

async function readList(fileName) {
  const full = path.join(dataDir, fileName);
  const raw = await fs.readFile(full, "utf-8");
  const normalized = (raw || "[]").replace(/^\uFEFF/, "").trim() || "[]";
  return JSON.parse(normalized);
}

async function writeList(fileName, list) {
  const full = path.join(dataDir, fileName);
  await fs.writeFile(full, JSON.stringify(list, null, 2), "utf-8");
}

function taoId(prefix = "id") {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

module.exports = { readList, writeList, taoId };
