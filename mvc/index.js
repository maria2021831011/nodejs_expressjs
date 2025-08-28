const express = require("express");
const app = express();
const PORT = 4000;

// middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// import routes
const userrouter = require("./routes/user.route");
const productsrouter = require("./routes/products.route");

app.use("/users", userrouter);
app.use("/products", productsrouter);

// 404 handler
app.use((req, res, next) => {
  res.status(404).json({
    message: "Resource not found",
  });
});

// start server
app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});
