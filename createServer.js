///////////////////////////////////////////////////////////
///FILES

const fs=require('fs');
const http=require('http');
const url=require('url');



/////////////////////////////////////////////////////////////////
///SERVER

const server=http.createServer((req,res)=>{
    console.log(req.url);
    console.log('Hello from server');
});

server.listen(80000,'127.0.0.1',()=>{
    console.log('Listening to request on port 8000');
});
    
