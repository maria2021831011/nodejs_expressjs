const http=require("http");

const locc=http.createServer((req,res)=>{
res.end("hi.... i am maria");
});
locc.listen(3000,()=>{
    console.log("local host run ");
});