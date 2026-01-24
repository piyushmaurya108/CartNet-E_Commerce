const mongoose  = require('mongoose')
  // mongodb://127.0.0.1:27017/cartnet this url is ony for devlopment phase .
const  config = require("config");
const dbgr  = require("debug")("development:mongoose");
// $env:DEBUG="development:*

mongoose
.connect(`${config.get("MONGODB_URI")}/cartnet`)
.then(function(){
     dbgr("connected")
})
.catch(function(err){
     console.log(err);
})
// it give contole to db cartnet 
module.exports = mongoose.connection ;

