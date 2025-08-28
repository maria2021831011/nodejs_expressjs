const express = require("express");
const router = express.Router();
const { getUsers, saveUser } = require("../controllers/users.controller");

// /users → GET form
router.get("/", getUsers);

// /users → POST data
router.post("/", saveUser);

module.exports = router;
