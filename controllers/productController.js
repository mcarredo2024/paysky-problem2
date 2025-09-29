const Product = require('../models/product');

exports.getAllProducts = (req, res) => {
  res.json(Product.findAll());
};

exports.getProductById = (req, res) => {
  const product = Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
};

exports.createProduct = (req, res) => {
  const { name, price } = req.body;
  if (!name || price === undefined) return res.status(400).json({ message: 'Name and price required' });
  const newProduct = Product.create({ name, price });
  res.status(201).json(newProduct);
};

exports.updateProduct = (req, res) => {
  const updatedProduct = Product.update(req.params.id, req.body);
  if (!updatedProduct) return res.status(404).json({ message: 'Product not found' });
  res.json(updatedProduct);
};

exports.deleteProduct = (req, res) => {
  const success = Product.delete(req.params.id);
  if (!success) return res.status(404).json({ message: 'Product not found' });
  res.json({ message: 'Product deleted successfully' });
};
