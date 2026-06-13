const User = require('../models/User');
const nodemailer = require('nodemailer');
const crypto = require('crypto');


//Email transporter Setup

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'daksheshchaudhary85@gmail.com',
        pass: 'tmrvbxmkaitbodil' //Use environment variables in production for security
    }
});

const generateOTP = () => crypto.randomInt(100000, 999999).toString();


exports.register = async(req, res) => {
    try {
        const { name, email, password } = req.body;
        let user = await User.findOne({ email });

        if (user) return res.status(400).json({ message: 'User already exists' });

        const otp = generateOTP();
        const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);
        user = new User({ name, email, password, otp, otpExpiry });
        await user.save();

        await transporter.sendMail({
            from: 'daksheshchaudhary85@gmail.com',
            to: email,
            subject: 'OTP for Registration',
            text: `Your OTP is: ${otp}`
        });
        res.status(201).json({ message: `User registered .Please verify OTP sent to email. ` });
    } catch (err) {
        res.status(500).json({ message: 'Error registering user', error: err.message });
    }
};


exports.verifyOTP = async(req, res) => {
    try {
        const { email, otp } = req.body;
        const user = await User.findOne({ email });

        if (!user) return res.status(400).json({ message: 'User not found' });
        if (user.isVerified) return res.status(400).json({ message: 'User already verified' });
        if (user.otp !== otp || user.otpExpiry < new Date()) {
            return res.status(400).json({ message: 'Invalid or expired OTP' });
        }
        user.isVerified = true;
        user.otp = undefined;
        user.otpExpiry = undefined;
        await user.save();
        res.status(200).json({ message: 'OTP verified successfully. User is now verified.' });
    } catch (err) {
        res.status(500).json({ message: 'Error verifying OTP', error: err.message });
    }
};

exports.resendOTP = async(req, res) => {
    try {
        const { email } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: 'User not found' });
        if (user.isVerified) return res.status(400).json({ message: 'User already verified' });
        const otp = generateOTP();
        user.otp = otp;
        const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);
        await user.save();

        await transporter.sendMail({
            from: 'daksheshchaudhary85@gmail.com',
            to: email,
            subject: 'Resend OTP',
            text: `Your new OTP is: ${otp}`

        });
        res.json({ message: 'OTP resent successfully.' });
    } catch (err) {
        res.status(500).json({ message: 'Error resending OTP', error: err.message });
    }
};



//login user 

exports.login = async(req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });

        if (!user) return res.status(400).json({ message: 'User not found' });
        //if (!user.isVerified) return res.status(400).json({ message: 'Please verify your email before logging in' });
        if (user.password !== password) return res.status(400).json({ message: 'Invalid credentials' });

        if (!user.isVerified) {
            return res.status(400).json({ message: 'Email not Verified .Please Verify Otp.' });
        }
        req.session.user = { id: user._id, email: user.email, name: user.name };
        res.json({ message: 'Login successful' });
    } catch (error) {
        res.status(500).json({ message: 'Error logging in', error });
    }
};


//logout user

exports.logout = (req, res) => {
    req.session.destroy((err) => {
        if (err) return res.status(500).json({ message: 'Error logging out' });
        res.json({ message: 'Logout successful' });
    });
};


//dashboard (Protected Route)

exports.dashboard = async(req, res) => {
    res.json({ message: `Welcome to the dashboard,${req.session.user.name}` });
};