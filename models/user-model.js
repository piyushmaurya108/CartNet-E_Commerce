const mongoose  = require('mongoose')
// mongoose.connect("mongodb://127.0.0.1:27017/cartnet")
const userSchema =  mongoose.Schema({
   fullname  : {
        type: String ,
        minLength: 3 ,
        trim : true 
    },
    email :String , 
    password : String ,

    role: {
    type: String,
    enum: ["user", "admin"],
    default: "user"
  },
  
    cart: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "product"
    }],
    orders:  {
        type : Array ,
        default: []
    }  ,
    contact  : Number ,
    picture :Buffer ,

} );

module.exports = mongoose.model("user" , userSchema);
