const express = require("express");
const app = express();

const main =require("./database.js");
const user = require("./Models/users.js")
const validateUser = require("./utils/validateUser.js")
const bcrypt = require("bcrypt");

// CRUD : Create Read Update Delete

// Database : array

app.use(express.json());


app.post("/register",async (req,res)=>{
    try{

        // validate  kya uske andar firstName
        // req.body ke andar data aaya hai , usmein first name present hona chahiye
       validateUser(req.body);

       // converting password into hash
       req.body.password=await bcrypt.hash(req.body.password,10)

        await user.create(req.body);
        res.status(200).send("User registered successfully");
    }
    catch(err){
        res.send("Error "+err.message);
    }
})




app.post("/login",async (req,res)=>{
     try{
        // validate karna
        const people = await user.findById(req.body._id);

        if(req.body.emailId === people.emailId)
            throw new Error("Invalid creadentials"); 

       const IsAllowed =  bcrypt.compare(req.body.password,people.password);

       if(!IsAllowed)
        throw new Error("Invalid credentials");

       res.send("Login successfully");

     }



     catch(err){
        res.send("Error "+err.message);
     }
})

app.get("/info",async (req,res)=>{
    try{
        const result = await user.find();
        res.send(result);
    }
    catch(error){
        res.send("Error"+ err.message);
    }
})

app.get("/user/:id",async (req,res)=>{
        try{
            const result = await user.findById(req.params.id);
            res.send(result);
        }
        catch(err){
            res.send("Error"+err.message);
        }
})


app.delete("/user/:id",async (req,res)=>{
     try{
            const result = await user.findByIdAndDelete(req.params.id);
            res.send("Deleted Succesfully");
        }
        catch(err){
            res.send("Error"+err.message);
        }
})

app.patch("/user",async (req,res)=>{
     try{
            const {_id, ...update}=req.body;
            const result = await user.findByIdAndUpdate(_id,update,{"runValidators":true});
            res.send("Updated Succesfully");
        }
        catch(err){
            res.send("Error "+err.message);
        }
})


main()
.then(async ()=> {
    console.log("connected to DB")
    app.listen(3000,()=>{
    console.log("Listening at port 3000"); 
})

})
.catch((err)=>console.log(err));



