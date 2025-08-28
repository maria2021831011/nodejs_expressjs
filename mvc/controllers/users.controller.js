
const path = require("path");
const usersDB = require("../models/users.model");

// GET → show form
exports.getUsers = (req, res) => {
  res.sendFile(path.join(__dirname, "../views/index.html"));
};

// POST → save user
exports.saveUser = (req, res) => {
  const name = req.body.name;
  const age = Number(req.body.age);

  const user = { name, age };
  usersDB.push(user);

  res.status(201).json({
    success: true,
    users: usersDB,
  });
};
