const { connectDB } = require("./config/database");
const express = require('express');
const User = require('./models/user');
const validateSignUpData = require("./utils/validation");
const bcrypt = require("bcrypt");
const validator = require('validator');
const cookieParser = require('cookie-parser');
const jwt = require('jsonwebtoken');
const userAuth = require("./middlewares/auth")

const app = express();
app.use(express.json());
app.use(cookieParser());


app.post("/login", async (req, res) => {
    try {
        if (!req.body) {
            throw new Error('Enter your email and password to login');
        }
        const { emailID, password } = req.body;

        if (!emailID) {
            throw new Error('Enter your Email');
        }
        if (!validator.isEmail(emailID)) {
            throw new Error("Email is invalid");
        }
        const user = await User.findOne({ emailID: req.body.emailID });
        if (!user) {
            throw new Error('Invalid credentials');
        }

        if (!password) {
            throw new Error("Enter your password");
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new Error("Invalid credentials");
        }
        const token = jwt.sign({ _id: user._id }, "Akash@12345");

        res.cookie("token", token);
        res.send("login sucessful");
    }
    catch (err) {
        res.status(401).send(err.message)
    }

})

app.get("/profile", userAuth, async (req, res) => {
    try {
        const user = req.user;
        res.send(user);
        console.log('user validated')
    }
    catch (err) {
        res.status(401).send(err.message);
    }
})

app.post("/sendRequest", userAuth, async (req, res) => {
    try {
        const user = req.user;
        res.send(`${user.firstName} sends you a connection request`);
    }
    catch (err) {
        res.status(401).send(err.message);
    }
})

app.post("/signup", async (req, res) => {
    try {
        const { firstName, lastName, emailID, password } = req.body;

        validateSignUpData(req);

        const existingUser = await User.findOne({ emailID: emailID });
        if (existingUser) {
            throw new Error("Email is already registered");
        }
        const passwordHash = await bcrypt.hash(password, 10);

        const user = new User({
            firstName,
            lastName,
            emailID,
            password: passwordHash
        });
        await user.save();
        res.send("user is saved sucessfully")
    }
    catch (err) {
        res.status(401).send(err.message)
    }
})



app.get("/find", async (req, res) => {
    try {
        const user = await User.findOne({ emailID: req.query.emailID });
        if (!user) {
            throw new Error("user not found");
        }
        else {
            res.send(user);
        }
    }
    catch (err) {
        res.status(401).send(err.message)
    }
})

connectDB().then(() => {
    console.log("✅ Connected to Database successfully");
    app.listen(3000, () => {
        console.log("🚀 Server is successfully running at the port 3000");
    });
})
    .catch(() => {
        console.log("❌ Failed to connect to Database");
    });

