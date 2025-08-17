const mongoose = require('mongoose');

// Now connect our NodeJS appplication with database using connection string by using mongoose.connect

const connectDB=async ()=>{
    await mongoose.connect("mongodb+srv://Tusharchaudhary:create12345@tushar-nodejs.qnz3sxu.mongodb.net/Dev")
}

module.exports={connectDB};