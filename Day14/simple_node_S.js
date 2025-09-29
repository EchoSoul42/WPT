const http =require('http');
const url =require('url');

const server=http.createServer((req,res)=>{
    const myurl =url.parse(req.url,true)
    console.log(myurl);
    if(req.url==='/home'){
        const user=myurl.query.myname;
            res.write("THIS IS home PAGE"+user)
            res.end(user)
    }
    if(req.url==='/'){
        
            res.write("THIS IS INDEX PAGE")
            res.end()
    }
    if(req.url==='/contact'){
            res.write("THIS IS CONTACT PAGE")
            res.end()
    }
    
});
server.listen(3000,()=>{
    console.log("SERVER IS LIVE")
})