const mongoose = require('mongoose');
const User = require('../models/User'); //Import the user model


const MONGO_URI = "mongodb+srv://daksheshchaudhary85_db_user:RzZC2j1FmNJI1n6Y@cluster0.fitcxsl.mongodb.net/?appName=Cluster0";

const connectDB = async() => {
    try {
        // Connect to MongoDB
        await mongoose.connect(MONGO_URI);
        console.log('MongoDb connected Sucessfully');

        await User.createCollection();
        console.log('User collectoion created sucessfully');
    } catch (err) {
        console.error('MongoDB connection failed:', err.message);
        process.exit(1); //Exit the process with failure
    }
};

connectDB();

module.exports = connectDB;