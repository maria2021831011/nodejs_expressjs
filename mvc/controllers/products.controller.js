const path = require("path");
const productsDB = require("../models/products.model");

// GET → show form
exports.getProducts = (req, res) => {
  res.sendFile(path.join(__dirname, "../views/products.html"));
};

// POST → save product
exports.saveProducts = (req, res) => {
  const name = req.body.name;
  const price = Number(req.body.price);

  const product = { name, price };
  productsDB.push(product);

  res.status(201).json({
    success: true,
    products: productsDB,
  });
};
