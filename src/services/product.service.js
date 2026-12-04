import { ProductModel } from "../models/product.model.js";
import { HttpError } from "../utils/HttpError.js";

// Valida y "limpia" los datos del producto.
// Con partial = true (actualización) solo valida los campos que lleguen.
const buildProductData = (body = {}, partial = false) => {
  const { title, price, category, description, image } = body;
  const data = {};

  if (!partial || title !== undefined) {
    if (typeof title !== "string" || !title.trim()) {
      throw new HttpError(400, "El campo 'title' es obligatorio y debe ser texto");
    }
    data.title = title.trim();
  }

  if (!partial || price !== undefined) {
    const numericPrice = Number(price);
    if (price === undefined || price === null || price === "" || Number.isNaN(numericPrice) || numericPrice < 0) {
      throw new HttpError(400, "El campo 'price' es obligatorio y debe ser un número mayor o igual a 0");
    }
    data.price = numericPrice;
  }

  if (!partial || category !== undefined) {
    if (typeof category !== "string" || !category.trim()) {
      throw new HttpError(400, "El campo 'category' es obligatorio y debe ser texto");
    }
    data.category = category.trim();
  }

  // Campos opcionales
  if (description !== undefined) data.description = String(description);
  if (image !== undefined) data.image = String(image);

  if (partial && Object.keys(data).length === 0) {
    throw new HttpError(400, "No se enviaron campos válidos para actualizar");
  }

  return data;
};

export const ProductService = {
  getAll: () => ProductModel.findAll(),

  async getById(id) {
    const product = await ProductModel.findById(id);
    if (!product) throw new HttpError(404, `No existe un producto con id '${id}'`);
    return product;
  },

  create(body) {
    const data = buildProductData(body);
    return ProductModel.create(data);
  },

  async update(id, body) {
    await this.getById(id); // lanza 404 si no existe
    const data = buildProductData(body, true);
    return ProductModel.update(id, data);
  },

  async remove(id) {
    await this.getById(id); // lanza 404 si no existe
    await ProductModel.remove(id);
  },
};
