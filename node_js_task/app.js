const express = require("express");  // ✅ correct
const app = express();
app.get("/",(req,res)=>{
    res.send("I AM A GET request at home route");
});
app.post("/",(req,res)=>{
    res.send("I AM A post request at home route");
});
app.put("/",(req,res)=>{
    res.send("I AM A put request at home route");
});
app.delete("/",(req,res)=>{
    res.send("I AM A delete request at home route");
});
module.exports=app;