const validator = require('validator');

const validateSignUpData = (req) => {

    const { firstName, lastName, emailID, password } = req.body;
    if (req.body.firstName) {
        req.body.firstName = req.body.firstName.trim();
    }
    if (req.body.lastName) {
        req.body.lastName = req.body.lastName.trim();
    }
    if(req.body.emailID){
        req.body.emailID=req.body.emailID.toLowerCase();
    }

    if (!firstName) {
        throw new Error("firstName is required");
    }
    if (firstName.length < 3 || firstName.length > 30) {
        throw new Error("firstName must be between 3 and 30 characters");
    }
    if (!validator.isAlpha(firstName, "en-US", { ignore: " .`-" })) {
        throw new Error("firstName is not valid");
    }

    if (lastName) {
        if (!validator.isAlpha(lastName, "en-US", { ignore: " .`-" })) {
            throw new Error("lastName is not valid");
        }
        if (lastName.length < 3 || lastName.length > 30) {
            throw new Error("lastName must be between 3 and 30 characters");
        }
    }
    if (!emailID) {
        throw new Error("Email is required");
    }

    if (!validator.isEmail(emailID)) {
        throw new Error("Email is invalid");
    }

    if (!password) {
        throw new Error("password is required");
    }
    if (!validator.isStrongPassword(password)) {
        throw new Error("Enter strong password");
    }
}

module.exports = validateSignUpData;
