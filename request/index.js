/*const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3005;

// parse application/x-www-form-urlencoded
app.use(bodyParser.urlencoded({ extended: false }));

// parse application/json
app.use(bodyParser.json());

// Home route
app.get("/", (req, res) => {
  res.send("Hello, this is the home route!");
});

// GET /user -> works with query string
// Example: http://localhost:3005/user?name=Maria
app.get("/user", (req, res) => {
  const name = req.query.name || "Guest"; // fallback if no query param
  res.send(`(GET) Welcome ${name}`);
});

// POST /user -> works with JSON body
// Example body: { "name": "Maria" }
app.post("/user", (req, res) => {
  const name = req.body?.name || "Guest"; // fallback if body missing
  res.send(`(POST) Welcome ${name}`);
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server is running at http://localhost:${PORT}`);
});
*/
const express = require("express");
const app = express();
const PORT = 3001;
const bodyParser = require("body-parser");
const path = require("path");

// Middleware
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// Serve HTML file
app.get("/register", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Handle form submission
app.post("/register", (req, res) => {
  const fullName = req.body.fullName;
  const age = req.body.age;
  res.send(`<h2>Your name is ${fullName} and age is ${age}</h2>`);
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server is running at http://localhost:${PORT}/register`);
});
