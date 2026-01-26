const express = require("express");
const router = express.Router();
const  ownerModel = require("../models/owner-model");
const productModel = require("../models/product-model");
const isLoggedin = require("../middlewares/isLoggedin");
const isAdmin = require("../middlewares/isAdmin");

const { render } = require("ejs");

router.get("/", function (req, res) {
    res.send("hi its working");
});

// by this jo create wale kaam hai wo
//  sirf develpoment enviroment me ho
//  paye ga 

// if( process.env.NODE_ENV === "production" ) {

//    console.log(process.env.NODE_ENV);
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
// }
// router.get("/admin", async function (req, res) {
//     let success =  req.flash("success");
//     res.render("createproduct",{success});
// })

router.get("/admin", isLoggedin, isAdmin, async function (req, res) {
    let success = req.flash("success");
    let products = await productModel.find({});
    res.render("createproduct", { success, products });
});



module.exports = router;


