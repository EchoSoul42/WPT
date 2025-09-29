const exp = require('express')
const app =exp()
const f =require('fs')
const users = require('./MOCK_DATA.json');
const { json } = require('stream/consumers');
app.use(exp.urlencoded({extended:false}))

app.get('/',(req,res)=>{
    return res.end('HEY USER, WELCOME TP EARTH');
})
app.get('/users',(req,res)=>{
    return res.json(users);
})
app.get('/users/:id',(req,res)=>{
    const id=Number(req.params.id)
     const user = users.find((user)=>user.id===id)
    return res.json(user)

}).get('/user/:ip_address',(req,res)=>{
    const ip_address =req.params.ip_address
    const user=users.find((user)=>user.ip_address === ip_address)
    return res.json(user);
})



.post('/add',(req, res)=>{
    const nuser =req.body;
    nuser.id =users.length+1;
    users.push(nuser)
    f.writeFile('./MOCK_DATA.json',JSON.stringify(users,null,2),(err)=>{
        if(err){
            return res.status(500).end("Failed to add");
        }else{
            return res.status(200).json(nuser)
        }
    })
})




.delete('/delete/:id',(req,res)=>{
   const id =req.params.id
   const index =users.findIndex((user)=>user.id===id)
   const duser =users.splice(index,1)
    
   f.writeFile("./MOCK_DATA.json",JSON.stringify(users,null,2),(err)=>{
     if(err){
        return res.status(500).json({error :"ERROR IN PROCESS"})
     }
      return res.status(200).json({MSG :" PROCESS COMPLETED",DELETED_U :duser})
   })
  
   
   
}).patch('/user/:id',(req,res)=>{
    const id =Number(req.params.id)
   const user =users.find((user)=>user.id ===id)
    return res.json(user);
}).listen(4400,()=>
{
    console.log("SERVER IS LIVE")
})