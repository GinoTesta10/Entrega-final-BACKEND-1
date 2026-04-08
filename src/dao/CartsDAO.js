const Cart = require("./models/cart.model");

class CartsDAO {
  async createCart() {
    return await Cart.create({ products: [] });
  }

  //  populate() para traer los datos completos del producto
  async getCartById(id) {
    return await Cart.findById(id).populate("products.product");
  }

  async addProductToCart(cartId, productId) {
    const cart = await Cart.findById(cartId);
    const itemIndex = cart.products.findIndex(
      (p) => p.product.toString() === productId,
    );

    if (itemIndex >= 0) {
      // Si ya existe, incrementar cantidad
      cart.products[itemIndex].quantity += 1;
    } else {
      // Si no existe, agregar
      cart.products.push({ product: productId, quantity: 1 });
    }

    return await cart.save();
  }

  //  Eliminar UN producto del carrito
  async removeProductFromCart(cartId, productId) {
    return await Cart.findByIdAndUpdate(
      cartId,
      { $pull: { products: { product: productId } } },
      { new: true },
    );
  }

  //  Reemplazar TODOS los productos del carrito
  async updateCartProducts(cartId, products) {
    return await Cart.findByIdAndUpdate(cartId, { products }, { new: true });
  }

  //  Actualizar cantidad de UN producto
  async updateProductQuantity(cartId, productId, quantity) {
    return await Cart.findOneAndUpdate(
      { _id: cartId, "products.product": productId },
      { $set: { "products.$.quantity": quantity } },
      { new: true },
    );
  }

  //  Vaciar el carrito
  async clearCart(cartId) {
    return await Cart.findByIdAndUpdate(
      cartId,
      { products: [] },
      { new: true },
    );
  }
}

module.exports = new CartsDAO();
