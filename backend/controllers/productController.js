const asyncHandler = require("express-async-handler");
const Product = require("../models/Product");
exports.getProducts = asyncHandler(async (req, res) => {
  const products = await Product.find();
  res.json(products);
});
exports.getProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }
  res.json(product);
});
exports.createProduct = asyncHandler(async (req, res) => {
  const { title, description, image, price, countInStock } = req.body;
  const product = await Product.create({
    title,
    description,
    image,
    price,
    countInStock,
  });
  res.status(201).json(product);
});
exports.updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }
  Object.assign(product, req.body);
  await product.save();
  res.json(product);
});
exports.deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  await Product.findByIdAndDelete(req.params.id);

  res.json({ message: "Product removed successfully" });
});
