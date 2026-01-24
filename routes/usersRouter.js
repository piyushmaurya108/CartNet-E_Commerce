const express = require("express");
const router = express.Router();
const  userModel = require("../models/user-model");
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken");

const { registerUser,loginUser,logout}  = require("../controllers/authcontrollers");

router.get("/", function (req, res) {
    res.send("hi its working");
});


router.post("/register", registerUser ); 
router.post("/login", loginUser ); 
router.get("/logout", logout ); 


module.exports = router;
