const { readList, writeList, taoId } = require("../utils/txtStore");

exports.getAll = async (req, res, next) => {
  try {
    const menu = await readList("menu.txt");
    return res.json(menu);
  } catch (e) {
    return next(e);
  }
};

exports.create = async (req, res, next) => {
  try {
    const { tenMon, gia, moTa, loai } = req.body;
    const hinhAnh = req.file ? `/uploads/${req.file.filename}` : "";
    if (!tenMon || !gia || !moTa || !loai || !hinhAnh) {
      return res.status(400).json({ message: "Vui long nhap day du thong tin mon." });
    }

    const menu = await readList("menu.txt");
    const mon = { _id: taoId("mon"), tenMon, gia: Number(gia), moTa, loai, hinhAnh };
    menu.unshift(mon);
    await writeList("menu.txt", menu);

    return res.status(201).json(mon);
  } catch (e) {
    return next(e);
  }
};

exports.update = async (req, res, next) => {
  try {
    const menu = await readList("menu.txt");
    const idx = menu.findIndex((m) => String(m._id) === String(req.params.id));
    if (idx < 0) return res.status(404).json({ message: "Khong tim thay mon." });

    const payload = {
      ...req.body,
      gia: req.body.gia ? Number(req.body.gia) : menu[idx].gia,
    };
    if (req.file) payload.hinhAnh = `/uploads/${req.file.filename}`;
    menu[idx] = { ...menu[idx], ...payload };
    await writeList("menu.txt", menu);

    return res.json(menu[idx]);
  } catch (e) {
    return next(e);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const menu = await readList("menu.txt");
    const idx = menu.findIndex((m) => String(m._id) === String(req.params.id));
    if (idx < 0) return res.status(404).json({ message: "Khong tim thay mon." });

    menu.splice(idx, 1);
    await writeList("menu.txt", menu);
    return res.json({ message: "Da xoa mon." });
  } catch (e) {
    return next(e);
  }
};
