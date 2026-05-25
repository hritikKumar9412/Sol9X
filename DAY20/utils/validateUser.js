const validator = require("validator");

function validateUser(data){
    const mandotaryField = ["firstName","emailId","age","password"]
        const isAllowed = mandotaryField.every((k)=>Object.keys(data).includes(k));
        
        if(!isAllowed)
            throw new Error("Fields Missing");

        // Password validation karenge
        // firstName > 3 max >20

        if(!validator.isEmail(data.emailId))
            throw new Error (" Invalid Email");

        if(!validator.isStrongPassword(data.password))
            throw new Error (" Weak Password");

        if(data.firstName.length < 3 || data.firstName.length>20)
            throw new Error(" Name should atleast have 3 character and atmost 20")
        
    };

    module.exports = validateUser;