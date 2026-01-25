const express = require("express");
const router = express.Router();
const productModel = require("../models/product-model");
const upload = require("../config/multer-config");
const isLoggedin = require("../middlewares/isLoggedin");
const isAdmin = require("../middlewares/isAdmin");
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


router.get("/edit/:id", isLoggedin, isAdmin, async function (req, res) {
    try {
        let product = await productModel.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ error: "Product not found" });
        }
        // Convert image buffer to base64 for JSON response
        res.json({
            _id: product._id,
            name: product.name,
            price: product.price,
            discount: product.discount,
            panelcolor: product.panelcolor,
            textcolor: product.textcolor,
            bgcolor: product.bgcolor,
            image: product.image.toString('base64')
        });
    } catch (err) {
        console.log("error fetching product", err);
        res.status(500).json({ error: "Failed to fetch product" });
    }
});
router.post("/update/:id", isLoggedin, isAdmin, upload.single("image"), async function (req, res) {
    try {
        let { name, price, discount, panelcolor, textcolor, bgcolor } = req.body;
        let updateData = {
            name,
            price,
            discount,
            panelcolor,
            textcolor,
            bgcolor
        };

        if (req.file) {
            updateData.image = req.file.buffer;
        }

        await productModel.findByIdAndUpdate(req.params.id, updateData, { new: true });
        req.flash("success", "Product updated successfully");
        res.redirect("/owners/admin");
    } catch (err) {
        console.log("error in updating product", err);
        req.flash("error", "Failed to update product");
        res.redirect("/owners/admin");
    }
});

router.get("/delete/:id", isLoggedin, isAdmin, async function (req, res) {
    try {
        await productModel.findByIdAndDelete(req.params.id);
        req.flash("success", "Product deleted successfully");
        res.redirect("/owners/admin");
    } catch (err) {
        console.log("error in deleting product", err);
        req.flash("error", "Failed to delete product");
        res.redirect("/owners/admin");
    }
});

module.exports = router;
