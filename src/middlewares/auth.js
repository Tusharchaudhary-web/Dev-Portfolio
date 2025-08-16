const User = require("../models/user");
const jwt = require('jsonwebtoken');

const userAuth = async (req, res, next) => {
    try {
        const { token } = req.cookies;
        if (!token) {
            throw new Error('Please login');
        }
        const decodedData = jwt.verify(token, "Akash@12345");

        const { _id } = decodedData;
        const user = await User.findById(_id);
        req.user = user;
        next();
    }
    catch (err) {
        res.status(401).send(err.message);
    }
}


module.exports = userAuth;