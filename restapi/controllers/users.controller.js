const { v4: uuid4 } = require("uuid");
let users = require("../models/users.model");

// GET all users
const getallusers = (req, res) => {
  res.status(200).json({ users });
};

// CREATE new user
const createuser = (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: "Name and email are required" });
  }

  const newuser = { id: uuid4(), name, email };
  users.push(newuser);

  res.status(201).json({
    message: "User created successfully",
    user: newuser
  });
};

// UPDATE user by ID
const updateuser = (req, res) => {
  const userid = req.params.id;
  const { name, email } = req.body;

  if (!name && !email) {
    return res.status(400).json({ message: "At least one field required" });
  }

  const updatedUsers = users
    .filter(user => user.id === userid)
    .map(user => {
      if (name) user.name = name;
      if (email) user.email = email;
      return user;
    });

  if (updatedUsers.length === 0) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(200).json({
    message: "User updated successfully",
    user: updatedUsers[0]
  });
};

// DELETE user by ID
const deleteuser = (req, res) => {
  const userid = req.params.id;
  const initialLength = users.length;

  users = users.filter(user => user.id !== userid);

  if (users.length === initialLength) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(200).json({ message: "User deleted successfully" });
};

module.exports = { getallusers, createuser, updateuser, deleteuser };
