const v1=require('fs');
//console.log(v1);
/*
v1.writeFile('demo.txt','hi i am maria',function(err){//override o kre
    if(err){
        console.log("failed");
    }else{
        console.log("success");
    }
})
v1.appendFile('demo.txt','hi i am maria',function(err){//add kra
    if(err){
        console.log("failed");
    }else{
        console.log("success");
    }
})*/
/*
v1.readFile('demo.txt','utf8',(err,data)=>{
    if(err){
        console.log("failed");
    }else{
        console.log(data);
    }
})*//*
v1.rename('demo.txt','demo2.txt',(err)=>{
    if(err){
        console.log("failed");
    }else{
        console.log("success");
    }
})*/
v1.unlink('demo2.txt',(err)=>{//delete
    if(err){
        console.log("failed");
    }else{
        console.log("success");
    }
})
//callback gyla soriye nile sunc hye jbe