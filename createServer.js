///////////////////////////////////////////////////////////
///FILES

const fs=require('fs');
const http=require('http');



/////////////////////////////////////////////////////////////////
///SERVER

const server=http.createServer((req,res)=>{
    console.log('Hello from server');
});

server.listen(80000,'127.0.0.1',()=>{
    console.log('Listening to request on port 8000');
});
    
