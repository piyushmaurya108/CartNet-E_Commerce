const express = require("express");
 

const router = express.Router();
const  ownerModel = require("../models/owner-model");
const { render } = require("ejs");
const isLoggedin = require("../middlewares/isLoggedin");
const isAdmin = require("../middlewares/isAdmin");

router.get("/", function (req, res) {
    res.send("hi its working");
});

// by this jo create wale kaam hai wo
//  sirf develpoment enviroment me ho
//  paye ga 

if( process.env.NODE_ENV === "development" ) {

   console.log(process.env.NODE_ENV);
router.get("/create", async function (req, res) {
   let owners =  await ownerModel.find()
   if(owners.length> 0) { return res
    .send(500)
    .send("you dont have permission to create account .")
   }
let{fullname ,
    email  ,
    password } = req.body;
  let createdOwner= await ownerModel.create({
    fullname ,
    email  , 
    password   ,
   });

   res.status(201).send("we created a new owner ") ;
});
}

router.get("/admin",isLoggedin, isAdmin, async function (req, res) {
    let success =  req.flash("success");
    res.render("createproduct",{success});
})





module.exports = router;


