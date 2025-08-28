require("dotenv").config();
const express=require("express");
const PORT=process.env.PORT||3002;
const app=express();
app.get("/",(req,res)=>{
    res.send("hello");
});
app.listen(PORT,()=>{
console.log(`http://localhost:${PORT}`);
});