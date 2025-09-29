// Simple in-memory storage for products
const products = [];
let productIdCounter = 1;

class Product {
  constructor({ name, price }) {
    this.id = productIdCounter++;
    this.name = name;
    this.price = price;
  }

  static create(data) {
    const product = new Product(data);
    products.push(product);
    return product;
  }

  static findAll() {
    return products;
  }

  static findById(id) {
    return products.find(p => p.id === Number(id));
  }

  static update(id, data) {
    const product = Product.findById(id);
    if (!product) return null;
    Object.assign(product, data);
    return product;
  }

  static delete(id) {
    const index = products.findIndex(p => p.id === Number(id));
    if (index === -1) return false;
    products.splice(index, 1);
    return true;
  }
}

module.exports = Product;
