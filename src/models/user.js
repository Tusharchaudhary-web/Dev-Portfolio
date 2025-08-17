const mongoose = require('mongoose');


// Now we will create a schema which will define the structure of documents in collection
// we will create model which will create a collection  and connect with schema

const userSchema = new mongoose.Schema({
    firstName: {
        type: String
    },
    lastName: {
        type: String
    },
    emailID: {
        type: String
    },
    password: {
        type: String
    },
    gender: {
        type: String
    }
})

const User = mongoose.model("user", userSchema);
module.exports = User;

// Model Connects the schema to a collection and lets you perform CRUD operations. ✅