const Product = require("./models/product.model");

class ProductsDAO {
  async getProducts({ limit = 10, page = 1, sort, query } = {}) {
    // Construir filtro
    const filter = {};
    if (query) {
      // Buscar por categoría o por disponibilidad (status)
      if (query === "true" || query === "false") {
        filter.status = query === "true";
      } else {
        filter.category = { $regex: query, $options: "i" };
      }
    }

    // Construir opciones de paginación
    const options = {
      limit,
      page,
      lean: true,
    };

    // Ordenamiento por precio
    if (sort === "asc") options.sort = { price: 1 };
    if (sort === "desc") options.sort = { price: -1 };

    return await Product.paginate(filter, options);
  }

  async getProductById(id) {
    return await Product.findById(id);
  }

  async createProduct(data) {
    return await Product.create(data);
  }

  async updateProduct(id, data) {
    return await Product.findByIdAndUpdate(id, data, { new: true });
  }

  async deleteProduct(id) {
    return await Product.findByIdAndDelete(id);
  }
}

module.exports = new ProductsDAO();
