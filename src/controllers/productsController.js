import createHttpError from 'http-error';
import { Product } from '../models/product.js';

export const getAllProducts = async (req, res) => {
  const products = await Product.find({ userId: req.user._id });

  res.status(200).json(products);
};

export const getProductById = async (req, res) => {
  const product = await Product.findOne({
    _id: req.params.productId,
    userId: req.user._id,
  });

  if (!product) {
    throw createHttpError(404, 'Product not found');
  }

  res.status(200).json(product);
};

export const createProduct = async (req, res) => {
  const { name, price, category, description } = req.body ?? {};

  const product = await Product.create({ name, price, category, description, userId: req.user._id });
  if (!product) {
    throw createHttpError(404, 'Product was not created');
  }

  res.status(201).json(product);
};

export const deleteProduct = async (req, res) => {
  const { productId } = req.params;

  const product = await Product.findOneAndDelete({ _id: productId, userId: req.user._id });
  if (!product) {
    throw createHttpError(404, 'Product not found');
  }

  res.status(200).json(product);
};

export const updateProduct = (req, res) => {
  const { productId } = req.params;
  const updates = {};

  for (const field of ['name', 'price', 'category', 'description']) {
    if (Object.hasOwn(req.body ?? {}, field)) {
      updates[field] = req.body[field];
    }
  }

  const product = Product.findOneOrUpdate(
    { _id: productId, userId: req.user._id },
    { $set: updates },
    { returnDocument: 'after', runValidator: true });

  if (!product) {
    throw createHttpError(404, 'Product not found');
  }

  res.status(200).json(product);
};
