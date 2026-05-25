const jwt = require("jsonwebtoken");
const user = require("../Models/users");






const userAuth = async (req,res,next)=>{
    try{
        const {token}=req.cookies;

            if(!token){
                throw new Error("Inavalid token");
            }
             const payload = jwt.verify(token,"Hritik@134567");
      

             const {_id}=payload;

             if(!_id){
                throw new Error("Id is missing in token");
             }
            const result = await user.findById(id);

            if(!result){
                throw new Error("No user found");
            }
            req.result = result;
            next();
    }
    catch(err){
        res.send("Error "+err.message);
    }   
}

module.exports = userAuth;