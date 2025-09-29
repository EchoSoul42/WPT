const exp =require('express');

const app =exp();

app.get('/',(req,res)=>{
    res.send(`HEY ${req.query.name}`);
    res.end();
})
app.listen(4400,()=>{
    console.log("SERVER IS LIVE")
})