const http=require("http");
const hostname='127.0.0.1';
const locc=http.createServer((req,res)=>{
    res.writeHead(202,{'Content-Type':'text/html'});
res.write("<h1>hello</h1>");
res.end();
});
locc.listen(3000,hostname,()=>{
    console.log(`local host run at http://${hostname}:3000`);
});