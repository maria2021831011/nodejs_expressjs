const express=require("express");

const router=express.Router();
router.get("/",(req,res)=>{
    res.send("I AM A GET request at home route");
});



router.get("/register",(req,res)=>{
    res.send("I AM A put register  at home route");
});
router.get("/login",(req,res)=>{
    res.send("I AM A login request at home route");
});
module.exports = router;
