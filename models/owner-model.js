const mongoose  = require('mongoose')
// mongoose.connect("mongodb://127.0.0.1:27017/cartnet")
const ownerSchema =  mongoose.Schema({
    fullname  : {
        type: String ,
        minLength: 3 ,
        trim : true 
    },
    email : String , 
    password : String ,
    isadmin : Boolean ,
    picture : String ,
    gstin : String 
} );

module.exports = mongoose.model("owner" , ownerSchema);
