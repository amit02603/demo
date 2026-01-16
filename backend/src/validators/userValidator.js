const {body}= require("express-validator");

exports.createUserValidator=[
body("name").notEmpty().withMessage("Name is required"),
body("email").notEmpty().isEmail().withMessage("Email is required")
]