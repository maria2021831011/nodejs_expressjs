const { getallusers, createuser, updateuser, deleteuser } = require("../controllers/users.controller");

const router = require("express").Router();

router.get("/", getallusers);
router.post("/", createuser);
router.put("/:id", updateuser);
router.delete("/:id", deleteuser);

module.exports = router;
