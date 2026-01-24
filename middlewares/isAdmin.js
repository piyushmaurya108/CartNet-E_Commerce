const express = require("express");
 const router = express.Router();
 const  userModel = require("../models/user-model");

  module.exports = function isAdmin(req, res, next) {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).send("Access Denied");
  }
  next();
};

 
  

 