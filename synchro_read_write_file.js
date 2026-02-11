// const name="node js introduction";
// console.log(name);

const fs=require('fs');
//1
// synchronous file reading
//const { text } = require('stream/consumers');
// const textIn=fs.readFileSync('starter/txt/input.txt','utf-8');
// console.log(textIn);
// // synchronous file writings/created
// const textOut=`this is what to know about avocado:${textIn}.\n Created On ${Date.now()}`;
// fs.writeFileSync('starter/txt/output.txt',textOut);
// console.log(textOut);


//2
// Non blocking Asychronous
// fs.readFile('starter/txt/start.txt','utf-8',(err,data)=>{
// console.log(data);
// });
 //const fs=require('fs');
 //3
 //callback Asynch
    fs.readFile('starter/txt/start.txt','utf-8',(err,data1)=>{
       fs.readFile(`starter/txt/${data1}.txt`,'utf-8',(err,data2)=>{
        console.log(data2);
        fs.readFile(`starter/txt/append.txt`,'utf-8',(err,data3)=>{
          console.log(data3);
            });
         });
    });
    console.log('reading use Asynch');