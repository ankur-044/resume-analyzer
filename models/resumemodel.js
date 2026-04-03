const mongoose = require('mongoose')
const resumeschema = new mongoose.Schema(
    {
        userId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            required:true

        },
        
        filename : String,
        skillsfound : [String],
        missingskills : [String],
        score : Number,
        jobmatchscore : Number,
        createdAt : {
            type : Date,
            default : Date.now

        }
    }
)
module.exports = mongoose.model("Resume",resumeschema)