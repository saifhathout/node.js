const productsModel = require('../models/productsModel');

const getAllProducts = (req, res) => {
  const products = productsModel.getProducts();
  res.status(200).json(products);
};

const getProductById = (req, res) => {
  const id = parseInt(req.params.id);
  const product = productsModel.findProductById(id);
  if (product) {
    res.status(200).json(product);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
};

const createProduct = (req, res) => {
  const { name, price, category } = req.body;
  if (!name || !price || !category) {
    return res.status(400).json({ message: 'Missing required fields' });
  }
  const newProduct = productsModel.createProduct({ name, price, category });
  res.status(201).json(newProduct);
};

const updateProduct = (req, res) => {
  const id = parseInt(req.params.id);
  const updatedData = req.body;
  const updatedProduct = productsModel.updateProduct(id, updatedData);
  if (updatedProduct) {
    res.status(200).json(updatedProduct);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
};

const deleteProduct = (req, res) => {
  const id = parseInt(req.params.id);
  const deleted = productsModel.deleteProduct(id);
  if (deleted) {
    res.status(200).json({ message: 'Product deleted successfully' });
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};