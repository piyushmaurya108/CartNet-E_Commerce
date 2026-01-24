const express = require("express");
const router = express.Router();
const isloggedin = require("../middlewares/isLoggedin")
const isAdmin = require("../middlewares/isAdmin");
const productModel = require("../models/product-model");
const userModel = require("../models/user-model");
const upload = require("../config/multer-config");


// router.get("/", isAdmin , function (req, res) {
//     res.redirect("/owners/admin");
// });

 router.get("/", function (req, res) {
    let error = req.flash("error")

    res.render("index", { error ,loggedin :false });
});

router.get("/shop" , isloggedin, async function (req, res) {
    let products = await productModel.find({});
    let success = req.flash("success");
    let placed = req.flash("placed");
    res.render("shop", { products, success, placed });
});

router.get( "/addtocart/:id" , isloggedin, async function (req, res) {
    let user = await userModel.findOne({email :req.user.email});
    user.cart.push(req.params.id);
    await user.save();
    req.flash("success" , "item added to cart");
    res.redirect("/shop");
}); 
 
router.get( "/checkout" , isloggedin, async function (req, res) {
    let user = await userModel.findOne({email :req.user.email});
    user.cart = [] ;
    await user.save();
    req.flash("placed" , " Your order placed"); 
    res.redirect("/shop");
}); 

router.get( "/cart" , isloggedin, async function (req, res) {
    let user = await userModel.findOne({email :req.user.email}).populate("cart");
   
    res.render("cart" , { cartitems : user.cart });
});
// ...existing code...

router.get("/profile", isloggedin, async function (req, res) {
    let user = await userModel.findOne({email: req.user.email});
    let success = req.flash("success");
    res.render("profile", { user: user, success: success });
});

router.post("/profile/update", isloggedin, upload.single("profileimage"), async function (req, res) {
    try {
        let { contact } = req.body;
        let updateData = {};

        if (contact) {
            updateData.contact = contact;
        }

        if (req.file) {
            updateData.picture = req.file.buffer;
        }

        let user = await userModel.findOneAndUpdate(
            { email: req.user.email },
            updateData,
            { new: true }
        );

        req.flash("success", "Profile updated successfully");
        res.redirect("/profile");
    } catch (err) {
        console.log("Error updating profile:", err);
        req.flash("error", "Failed to update profile");
        res.redirect("/profile");
    }
});

// ...existing code...
// router.get("/logout",isloggedin, function (req, res) {
     
//     res.render("shop");
// });



module.exports = router;
