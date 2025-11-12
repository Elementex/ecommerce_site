require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Product = require('../models/Product');
const products = [
  { title: 'Red T-Shirt', description: 'Comfortable cotton tee', image: '', price: 19.99, countInStock: 10 },
  { title: 'Blue Jeans', description: 'Slim fit jeans', image: '', price: 49.99, countInStock: 5 },
];
(async () => {
  await connectDB(process.env.MONGO_URI);
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log('Seeded products');
  process.exit();
})();
