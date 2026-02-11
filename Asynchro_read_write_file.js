
// Non blocking Asychronous
const fs=require('fs');

//1
// Non blocking Asychronous
// fs.readFile('starter/txt/start.txt','utf-8',(err,data)=>{
// console.log(data);
// });
  

 //2
 //callback Asynch data2,data3 
//  fs.readFile('starter/txt/start.txt','utf-8',(err,data1)=>{
//        fs.readFile(`starter/txt/${data1}.txt`,'utf-8',(err,data2)=>{
//         console.log(data2);
//         fs.readFile(`starter/txt/append.txt`,'utf-8',(err,data3)=>{
//           console.log(data3);
//             });
//          });
//     });
    console.log('reading use Asynch');
    //3  callback and write file usings ASYNCH 
    fs.readFile('starter/txt/start.txt','utf-8',(err,data1)=>{
       if (err)  return console.log('ERROR');

       fs.readFile(`starter/txt/${data1}.txt`,'utf-8',(err,data2)=>{
        console.log(data2);
        fs.readFile(`starter/txt/append.txt`,'utf-8',(err,data3)=>{
          console.log(data3);
          fs.writeFile('starter/txt/final.txt',`${data2}\n ${data3}`,'utf-8',(err)=>{
            console.log('You have written your Text');
          });
            });
         });
    });
    console.log('reading use Asynch');