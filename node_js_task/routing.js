const express = require("express");  // ✅ correct
const routing = express();
const userroute=require("./user_routs");
routing.use(userroute);
routing.use((req, res) => {
    res.status(404).send("<h1>Not valid URL || 404</h1>");
});
module.exports=routing;