
const express = require("express");
const router = express.Router(); //manage seperate routes

const { signup, login } = require("../controllers/userController");

// Signup route
router.post("/signup", signup); // register new user

// Login route
router.post("/login", login);  // login existing user
 
module.exports = router;
