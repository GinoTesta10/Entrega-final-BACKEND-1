const { Router } = require("express");
const productsDAO = require("../dao/ProductsDAO");
const cartsDAO = require("../dao/CartsDAO");

const router = Router();

// Lista de productos con paginación
router.get("/products", async (req, res) => {
  const { limit = 10, page = 1, sort, query } = req.query;
  const result = await productsDAO.getProducts({
    limit: +limit,
    page: +page,
    sort,
    query,
  });

  res.render("index", {
    products: result.docs,
    totalPages: result.totalPages,
    page: result.page,
    hasPrevPage: result.hasPrevPage,
    hasNextPage: result.hasNextPage,
    prevPage: result.prevPage,
    nextPage: result.nextPage,
  });
});

// Detalle de un producto
router.get("/products/:pid", async (req, res) => {
  const product = await productsDAO.getProductById(req.params.pid);
  res.render("productDetail", { product });
});

// Vista de un carrito
router.get("/carts/:cid", async (req, res) => {
  const cart = await cartsDAO.getCartById(req.params.cid);
  res.render("cart", { cart });
});

module.exports = router;
