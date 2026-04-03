const jwt = require('jsonwebtoken')
function authmiddleware(req,res,next){
    try{
        const authheader = req.headers.authorizatoion 
        if(!authheader){
            return res.status(401).json({message:"no token provided"})
        }
        const token = authheader.split(" ")[1]
        const decode = jwt.verify(token,process.env.JWT_SECRET)
        req.user = decode
        next()
    }catch(error){
       return res.status(401).json({message:"invalid or expired token"})
    }
}
module.exports=authmiddleware 
