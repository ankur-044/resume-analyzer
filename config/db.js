const mongoose = require('mongoose')

async function mongodb(){
    try{
       await mongoose.connect(process.env.MONGO_URL)
       console.log("mongodb connected successfully")
    }
    catch(error){
        console.log(error)

    }
}

module.exports = mongodb