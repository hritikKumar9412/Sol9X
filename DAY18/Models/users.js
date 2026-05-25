const mongoose = require('mongoose');
const { validate, applyTimestamps } = require('../../DAY16/Models/users');
const {Schema}=mongoose;


  const userSchema = new Schema({
   firstName:{
    type:String,
    required:true,
    minLength:2,
    maxLength:20
   },
   lastName:{
    type:String
   },
   age:{
    type:Number,
    min:14,
    max:80,
    required:true
   },  
   gender:{
    type:String,
   // enum:["male","female","others"]
   validate(value){
    if(!["male","female","other"].includes(value))
      throw new Error("Invalid Gender");
   }
   },
   emailId:{
    type:String,
     unique:true,
     required:true,
     trim:true,
     lowercase:true,
     immutable:true
    
   },
   password:{
    type:String,
     required:true
   },
   photo:{
    type:String,
    default:"This is default statement"
   }
  },{timestamps:true});

const user = mongoose.model("user",userSchema);

module.exports=user;