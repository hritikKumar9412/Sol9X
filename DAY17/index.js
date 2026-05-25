const express = require("express");
const app = express();

const main =require("./database.js");
const user = require("./Models/users.js")
// CRUD : Create Read Update Delete

// Database : array

app.use(express.json());


app.post("/register",async (req,res)=>{
    

    try{

        // validate  kya uske andar firstName
        // req.body ke andar data aaya hai , usmein first name present hona chahiye
        const mandotaryField = ["firstName","emailId","age"]
        const isAllowed = Object.keys(req.body).every((keys)=> mandotaryField.includes(keys));
        await user.create(req.body);
        res.send("User registered successfully");
    }
    catch(err){
        res.send("Error"+err.message);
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



