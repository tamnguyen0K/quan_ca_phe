const router = require("express").Router();
const c = require("../controllers/cart.controller");
const auth = require("../middleware/auth");
const role = require("../middleware/role");
router.get("/", auth, role("user"), c.getCart);
router.post("/items", auth, role("user"), c.addItem);
router.patch("/items/:monId", auth, role("user"), c.updateQty);
router.post("/checkout", auth, role("user"), c.checkout);
module.exports = router;
