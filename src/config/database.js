const mongoose = require('mongoose');

const connectDB=async ()=>{
    await mongoose.connect("mongodb+srv://Tusharchaudhary:create12345@tushar-nodejs.qnz3sxu.mongodb.net/Dev")
}

module.exports={connectDB};