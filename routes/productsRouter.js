const express = require("express");
const router = express.Router();
const productModel = require("../models/product-model");
const upload = require("../config/multer-config");

router.get("/", function (req, res) {
    res.send("hi its working");
});

router.post("/create", upload.single("image"),async function (req, res) {
     try{
          let { name, price, discount, panelcolor, textcolor,bgcolor } = req.body;
    let product = await productModel.create({
        image : req.file.buffer,
        name,
        price,
        discount,
        panelcolor,
        textcolor,
        bgcolor
    });
         req.flash("success" , "product created successfully");
         res.redirect("/owners/admin");
         
     }
     catch(err){
        console.log("error in creating product", err);
     }
         
})



module.exports = router;
