const fs = require('fs');
const path = require('path');

const productsPath = path.join(__dirname, '../data/products.json');

const getProducts = () => {
  const data = fs.readFileSync(productsPath, 'utf8');
  return JSON.parse(data).products;
};

const saveProducts = (products) => {
  const data = JSON.stringify({ products }, null, 2);
  fs.writeFileSync(productsPath, data);
};

const findProductById = (id) => {
  const products = getProducts();
  return products.find(p => p.id === id);
};

const createProduct = (newProduct) => {
  const products = getProducts();
  const maxId = products.reduce((max, p) => p.id > max ? p.id : max, 0);
  newProduct.id = maxId + 1;
  products.push(newProduct);
  saveProducts(products);
  return newProduct;
};

const updateProduct = (id, updatedData) => {
  const products = getProducts();
  const index = products.findIndex(p => p.id === id);
  if (index === -1) return null;
  products[index] = { ...products[index], ...updatedData, id: id };
  saveProducts(products);
  return products[index];
};

const deleteProduct = (id) => {
  const products = getProducts();
  const index = products.findIndex(p => p.id === id);
  if (index === -1) return false;
  products.splice(index, 1);
  saveProducts(products);
  return true;
};

module.exports = {
  getProducts,
  findProductById,
  createProduct,
  updateProduct,
  deleteProduct
};