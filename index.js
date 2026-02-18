///////////////////////////////////////////////////////////
///FILES

const fs=require('fs');
const http=require('http');
const url=require('url');



/////////////////////////////////////////////////////////////////
///SERVER
const replaceTemplate=(tem,product)=>{
   let output=tem.replace(/{%PRODUCTNAME%}/g,product.productName);
        output=output.replace(/{%IMAGE%}/g,product.image);
        output=output.replace(/{%PRICE%}/g,product.price);
        output=output.replace(/{%FROM%}/g,product.from);
        output=output.replace(/{%NUTRIENTS%}/g,product.nutrients);
        output=output.replace(/{%QUANTITY%}/g,product.quantity);
        output=output.replace(/{%DESCRIPTION%}/g,product.description);
        output=output.replace(/{%ID%}/g,product.id);

         if (!product.organic)  output = output.replace(/{%NOT_ORGANIC%}/g, 'not-organic');
        return output;

}
      


// const temOverview=fs.readFileSync('starter/templates/template-overview.html','utf-8');
// const temProduct=fs.readFileSync('starter/templates/template-card.html','utf-8');
// const temCard=fs.readFileSync('starter/templates/template-product.html','utf-8');
const temOverview = fs.readFileSync(
  'starter/templates/template-overview.html',
  'utf-8'
);

const temCard = fs.readFileSync(
  'starter/templates/template-card.html',
  'utf-8'
);

const temProduct = fs.readFileSync(
  'starter/templates/template-product.html',
  'utf-8'
);
const data=fs.readFileSync('final/dev-data/data.json','utf-8');

 const dataObj=JSON.parse(data);
const server=http.createServer((req,res)=>{
    //const pathName=req.url;
    const {query,pathname}=url.parse(req.url,true);

/////Overview page
    if (pathname==='/'||pathName==='/overview') {
        res.writeHead(200, { 'Content-type' :'text/html' });

        const cardsHtml=dataObj.map(el=>replaceTemplate(temCard,el)).join('');
         const output= temOverview.replace('{%PRODUCTS_CARDS%}',cardsHtml);
        // console.log(cardsHtml);
        res.end(output);
     }
    
    ////product page
    else if (pathname==='/product') {
       // res.end('This is product');
       const product=dataObj[query.id];
       const output=replaceTemplate(temProduct,product);
       res.end(output);
    }
    ////API
    else if (pathname==='/api') {
             res.writeHead(200, { 'Content-type' :'application/json' })
               res.end(data);
    }
    ////////////Not Found
    else{
        res.writeHead(404,{
            'content-type' :'text/html',
            'my-header':'server to client connection '
        });
         
        res.end('<h1>Page not found</h1>');
    }
});

server.listen(8000,'127.0.0.1',()=>{
    console.log('Listening to request on port:http://localhost:8000');
});
    
