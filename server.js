const fs = require("fs");

const http = require("http");
const port = process.env.PORT;
const hostname = '127.0.0.1';

const server=http.createServer((req,res)=>{
    if(req.url=="/"){
        fs.readFile("index.html",(err,data)=>{
res.writeHead(200,{"Content-Type":"text/html"});
res.write(data);
res.end();
        });
    }
    else if(req.url=="/about"){
        fs.readFile("about.html",(err,data)=>{
res.writeHead(200,{"Content-Type":"text/html"});
res.write(data);
res.end();
        });
    }
     else  if(req.url=="/contact"){
        fs.readFile("contact.html",(err,data)=>{
res.writeHead(200,{"Content-Type":"text/html"});
res.write(data);
res.end();
        });
    }
    else{
        fs.readFile("error.html",(err,data)=>{
res.writeHead(404,{"Content-Type":"text/html"});
res.write(data);
res.end();
        });
    }
});
/*// Correct: pass a function with (req, res) parameters
const server = http.createServer((req, res) => {
    res.statusCode = 200; // Optional, defaults to 200
    res.setHeader('Content-Type', 'text/plain');
console.log(req.url);
    res.end("Welcome   server");
});*/

server.listen(port, hostname, () => {
    console.log(`Server is running at http://${hostname}:${port}`);
});
//npx nodemon server.js