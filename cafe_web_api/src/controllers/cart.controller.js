const { readList, writeList } = require("../utils/txtStore");

async function getAllCarts() {
  return readList("carts.txt");
}

async function saveAllCarts(carts) {
  return writeList("carts.txt", carts);
}

async function getMenuById(monId) {
  const menu = await readList("menu.txt");
  return menu.find((m) => String(m._id) === String(monId));
}

function getOrCreateCart(carts, userId) {
  let cart = carts.find((c) => String(c.userId) === String(userId));
  if (!cart) {
    cart = { userId, items: [] };
    carts.push(cart);
  }
  return cart;
}

exports.getCart = async (req, res, next) => {
  try {
    const carts = await getAllCarts();
    const cart = getOrCreateCart(carts, req.user.id);
    await saveAllCarts(carts);
    return res.json(cart);
  } catch (e) {
    return next(e);
  }
};

exports.addItem = async (req, res, next) => {
  try {
    const { monId, soLuong } = req.body;
    const mon = await getMenuById(monId);
    if (!mon) return res.status(404).json({ message: "Mon khong ton tai." });

    const carts = await getAllCarts();
    const cart = getOrCreateCart(carts, req.user.id);
    const idx = cart.items.findIndex((x) => String(x.monId) === String(monId));

    if (idx >= 0) cart.items[idx].soLuong += Number(soLuong || 1);
    else cart.items.push({ monId: mon._id, tenMon: mon.tenMon, gia: mon.gia, hinhAnh: mon.hinhAnh, soLuong: Number(soLuong || 1) });

    await saveAllCarts(carts);
    return res.json(cart);
  } catch (e) {
    return next(e);
  }
};

exports.updateQty = async (req, res, next) => {
  try {
    const carts = await getAllCarts();
    const cart = getOrCreateCart(carts, req.user.id);
    const idx = cart.items.findIndex((x) => String(x.monId) === String(req.params.monId));
    if (idx < 0) return res.status(404).json({ message: "Mon khong co trong gio hang." });

    const qty = Number(req.body.soLuong || 0);
    if (qty <= 0) cart.items.splice(idx, 1);
    else cart.items[idx].soLuong = qty;

    await saveAllCarts(carts);
    return res.json(cart);
  } catch (e) {
    return next(e);
  }
};

exports.checkout = async (req, res, next) => {
  try {
    const carts = await getAllCarts();
    const cart = getOrCreateCart(carts, req.user.id);
    cart.items = [];
    await saveAllCarts(carts);
    return res.json({ message: "Dat mon thanh cong." });
  } catch (e) {
    return next(e);
  }
};
