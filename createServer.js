/////////////////////////////FILES
const fs=require('fs');
const http=require('http');
const url=require('url');

///////////////////////////////////////////////////////////
//SERVER.
const server=http.createServer((req,res)=>{
    console.log(req.url);
    res.end('Hello from Server')
    
});

server.listen(8000,'127.0.0.1',()=>{
   console.log('Listening to request on port 8000');
});