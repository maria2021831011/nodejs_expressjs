const express = require("express");
const app = express();
/*app.get(/^\/products\/(\d+)$/, (req, res) => {
  const id = req.params[0]; // regex group
  res.send(`<h2>Product ID = ${id}</h2>`);
});
*/
/*// শুধুমাত্র ৩-সংখ্যার digit allow করবে
app.get(/^\/products\/(\d{3})$/, (req, res) => {
  const id = req.params[0]; // regex group
  res.send(`<h2>Product ID = ${id}</h2>`);
});
// অন্য সব ক্ষেত্রে error
app.use((req, res) => {
  res.status(404).send("<h2>Invalid Product ID. Only 3 digits allowed!</h2>");
});*/

/*
app.use((req, res) => {
  res.status(404).send("<h2>Invalid product ID. Only digits are allowed!</h2>");
});
*/


// শুধু alphanumeric allow
app.get(/^\/products\/([A-Za-z0-9]+)$/, (req, res) => {
  const id = req.params[0];
  res.send(`<h2>Product ID = ${id}</h2>`);
});

// Invalid route
app.use((req, res) => {
  res.status(404).send("<h2>Not Found</h2>");
});



app.listen(3400, () => {
  console.log("Server running at http://localhost:3400");
});
