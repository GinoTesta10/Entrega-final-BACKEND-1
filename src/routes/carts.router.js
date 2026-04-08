const { Router } = require("express");
const cartsDAO = require("../dao/CartsDAO");

const router = Router();

router.post("/", async (req, res) => {
  try {
    const cart = await cartsDAO.createCart();
    res.status(201).json({ status: "success", payload: cart });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
});

//  GET con populate
router.get("/:cid", async (req, res) => {
  try {
    const cart = await cartsDAO.getCartById(req.params.cid);
    if (!cart)
      return res
        .status(404)
        .json({ status: "error", message: "Carrito no encontrado" });
    res.json({ status: "success", payload: cart });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
});

router.post("/:cid/products/:pid", async (req, res) => {
  try {
    const cart = await cartsDAO.addProductToCart(
      req.params.cid,
      req.params.pid,
    );
    res.json({ status: "success", payload: cart });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
});

//  Eliminar un producto del carrito
router.delete("/:cid/products/:pid", async (req, res) => {
  try {
    const cart = await cartsDAO.removeProductFromCart(
      req.params.cid,
      req.params.pid,
    );
    res.json({ status: "success", payload: cart });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
});

//  Reemplazar todos los productos del carrito
router.put("/:cid", async (req, res) => {
  try {
    const { products } = req.body;
    const cart = await cartsDAO.updateCartProducts(req.params.cid, products);
    res.json({ status: "success", payload: cart });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
});

//  Actualizar cantidad de un producto
router.put("/:cid/products/:pid", async (req, res) => {
  try {
    const { quantity } = req.body;
    const cart = await cartsDAO.updateProductQuantity(
      req.params.cid,
      req.params.pid,
      quantity,
    );
    res.json({ status: "success", payload: cart });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
});

// Vaciar el carrito
router.delete("/:cid", async (req, res) => {
  try {
    const cart = await cartsDAO.clearCart(req.params.cid);
    res.json({ status: "success", payload: cart });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
});

module.exports = router;
