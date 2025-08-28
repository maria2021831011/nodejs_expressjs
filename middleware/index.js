const express = require("express");
const app = express();
const PORT = 3000;
/*
// custom middleware
const myMiddleWare = (req, res, next) => {
  console.log("Middleware function");
  req.currentTime = new Date(Date.now());
  next();
};

app.use(myMiddleWare);

// routes
app.get("/", (req, res) => {
  console.log("I am home. " + req.currentTime);
  res.send("<h1>I am home route</h1>");
});

app.get("/about", (req, res) => {
  console.log("I am about. " + req.currentTime);
  res.send("<h1>I am about route</h1>");
});

// 404 handler (last এ রাখতে হবে)
app.use((req, res, next) => {
  res.status(404).send("404 bad url request");
});

// error handler (সর্বশেষ)
app.use((err, req, res, next) => {
  res.status(500).send("Something broke!");
});
*/
app.use(express.static("public"));
app.get("/",(req,res)=>{
  res.sendFile(__dirname+"/index.html");
})

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
