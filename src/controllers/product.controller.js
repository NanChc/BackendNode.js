import { ProductService } from "../services/product.service.js";

// Cada controlador recibe la petición, llama al servicio y responde.
// Los errores se delegan al middleware de errores con next(error).

export const getAllProducts = async (req, res, next) => {
  try {
    const products = await ProductService.getAll();
    res.status(200).json(products);
  } catch (error) {
    next(error);
  }
};

export const getProductById = async (req, res, next) => {
  try {
    const product = await ProductService.getById(req.params.id);
    res.status(200).json(product);
  } catch (error) {
    next(error);
  }
};

export const createProduct = async (req, res, next) => {
  try {
    const product = await ProductService.create(req.body);
    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
};

export const updateProduct = async (req, res, next) => {
  try {
    const product = await ProductService.update(req.params.id, req.body);
    res.status(200).json(product);
  } catch (error) {
    next(error);
  }
};

export const deleteProduct = async (req, res, next) => {
  try {
    await ProductService.remove(req.params.id);
    res.status(200).json({ message: `Producto '${req.params.id}' eliminado correctamente` });
  } catch (error) {
    next(error);
  }
};
