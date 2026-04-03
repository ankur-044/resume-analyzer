const mongoose = require('mongoose')

const userdata = new mongoose.Schema({
    name:String,
    email:{
        type:String,
        unique:true,

    },
    role:{
        type:String,
        enum:["user","admin"],
        default:"user"
    },
    refreshToken: String,
    
    password:String,
    createdAt:{
        type:Date,
        default:Date.now
    }

})

module.exports= mongoose.model('user',userdata)