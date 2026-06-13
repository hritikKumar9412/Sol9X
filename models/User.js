const mongoose = require('mongoose');


const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    otp: { type: String }, //otp for verification
    otpExpiry: { type: Date }, //expiry time for otp
    isVerified: { type: Boolean, default: false } //Email verification status
});


const User = mongoose.model('User', userSchema);
module.exports = User;