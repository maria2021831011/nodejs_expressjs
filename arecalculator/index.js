const express=require("express");
const app=express();
const PORT=3033;
const bodyparser=require("body-parser");
app.use(bodyparser.urlencoded({extended:false}));
app.use(bodyparser.json());
app.get("/",(req,res)=>{
res.sendFile(__dirname+"/index.html");
});
app.get("/circle",(req,res)=>{
res.sendFile(__dirname+"/circle.html");
});
app.get("/triangle",(req,res)=>{
res.sendFile(__dirname+"/triangle.html");
});

app.post("/triangle",(req,res)=>{
const height=req.body.height;
const base=req.body.base;
const area=0.5*base*height;
res.send(`triangle area is ${area}`);
});

app.post("/circle",(req,res)=>{
const radius=req.body.radius;

const area=2.1416*radius*radius;
res.send(`circle area is ${area}`);
});
app.listen(PORT ,()=>{
console.log(`server is running at http://localhost:${PORT}`);
});