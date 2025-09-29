const { create } = require('domain')
const http =require('http');
const { url } = require('inspector');
const server =http.createServer((req,res)=>{
 console.log(req.url);
 res.setHeader('content-type','text/html')
 res.end('<h1>THIS IS SERVER</h1>')
})
server.listen(3000,()=>{
    console.log("SERVER IS LIVE")
});