const express=require('express');
const cors=require("cors");
const bodyparser=require("body-parser");
const users = require('./models/users.model');
const usersrouter=require("./routes/users.route");
const app=express();
app.use(cors());
app.use(bodyparser.urlencoded({extended:true}));
app.use(bodyparser.json());
app.get("/",(req,res)=>{
res.sendFile(__dirname+"/views/index.html");
});
app.use("/users",usersrouter);
app.use((req,res,next)=>{
res.status(404).json({message:"route not found"});
});
app.use((err,req,res,next)=>{
res.status(500).json({message:"something broke"});
});
//passing app
module.exports=app;