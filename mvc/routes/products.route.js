const express = require("express");
const router = express.Router();
const { getProducts, saveProducts } = require("../controllers/products.controller");

// /products → GET form
router.get("/", getProducts);

// /products → POST data
router.post("/", saveProducts);

module.exports = router;
