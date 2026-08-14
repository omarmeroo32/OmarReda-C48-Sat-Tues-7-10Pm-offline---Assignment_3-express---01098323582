import express from "express";
import fs from "fs"
 const app = express();
 app.use(express.json());
let filepath = "users.json"
 app.post('/user', async(req,res)=>{
    let body = req.body
        let user=[]
try {
        let fsred = fs.readFileSync(filepath, { encoding: 'utf8' }); 
        user = fsred.trim() ? JSON.parse(fsred) : [];
    } catch (err) {
        user = [];
    }
        let data = user.find((u) =>u.email== body.email)
        if(data){
             return res.send("The user already exists")
        }
        user.push(body)
      fs.writeFileSync(filepath,JSON.stringify(user),{encode:'utf8'})
    res.status(200).send("Added successfully")
 })


app.patch("/user/:userid",(req,res)=>{
    let userid= req.params.userid
    let body = req.body
    let data = {}
     try{
         if(!body){
            res.status(405).send("not requir!!")
        }
          let edit=  fs.readFileSync(filepath,"utf8")
     data = JSON.parse(edit)
        let user = data.findIndex((u) => u.id ==userid)

        if(user==-1){
       return res.status(404).send("user not found!!")
    }
  data[user]={...data[user],...body}
    fs.writeFileSync(filepath,JSON.stringify(data),"utf8")
    res.status(200).send("edite done")
   
     }catch(err){
        console.log({msg:err.message})
        res.send("err")
     }
})
app.delete("/user/:userid",(req,res)=>{
   let userid = req.params.userid
    let data= []
    let delfil = fs.readFileSync(filepath,"utf8")
    data = JSON.parse(delfil)
   try{
      let user = data.filter((u)=>u.id !=userid)
      fs.writeFileSync(filepath,JSON.stringify(user),"utf8")
      res.send("delet done")
   
   }catch(err){
      console.log({msg:err.message})
   }
})

app.get("/user/getByName",(req,res)=>{
   
    try{
let userq = req.query.name
    let data= []
    let userfil = fs.readFileSync(filepath,"utf8")
    data = JSON.parse(userfil)

     let user = data.find((u) => u.name == userq)
     if(user){
      res.status(200).send(user)
     }else{
      res.send("not found")
     }
       
    }catch(err){
      console.log({msg:err.message})
      res.status(400).send("cheack your code!!")
    }

})
app.get("/user",(req,res)=>{
 try{
  let data= []
    let userfil = fs.readFileSync(filepath,"utf8")
    data = JSON.parse(userfil)
    res.status(200).send(JSON.stringify(data))

 }catch(err){
   console.log({msg:err.message})
   res.status(400).send("cheack your code")
 }

})

app.get("/user/:id",(req,res)=>{
   try{
      let id = req.params.id
 let data= []
    let userfil = fs.readFileSync(filepath,"utf8")
    data = JSON.parse(userfil)
    let user = data.find((u)=>u.id ==id)
    
    if(user){
      res.status(200).send(user)
    }else
      {res.status(404).send("user not found")}

   }catch(err){
      console.log({msg:err.message})
      res.send("cheack your code!")
   }
})

app.get("/user/filters/age",(req,res)=>{
   try{
      let userage = Number(req.query.age)
 let data= []
    let userfil = fs.readFileSync(filepath,"utf8")
    data = JSON.parse(userfil)
     let user = data.filter((u) =>u.age >= userage)
     return res.status(200).send(user)

   }catch(err){
      console.log({msg:err.message})
      res.send("cheack your code!!")
   }
})

 app.listen(195,()=>{
    console.log("im listen in port 195")
 })

