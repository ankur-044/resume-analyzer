const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const model = require('../models/usermodel')

function signAceessToken(user){
    return jwt.sign(
        {id:user._id, role: user.role},
        process.env.JWT_SECRET,
        {expiresIn:"15m"}
    )
}

function signRefreshToken(user){
    return jwt.sign(
        {id: user._id},
        process.env.REFRESH_SECRET,
        {expiresIn:"7d"}
    )
}

async function refresh(req,res){
    const {refreshToken} = req.body
    if(!refreshToken){
        return res.status(404).json({message:"no token"})
    }
    try{
        const decode = jwt.verify(refreshToken,REFRESH_SECRET)
        const user = await model.findById(decode.id)
        if(!user || user.refreshToken !== refreshToken){
            return res.status(403).json({message:"invalid refresh token"})
        }

        const newaccesstoken = signAceessToken(user)
        res.json({
            accesstoken : newaccesstoken
        })
    }catch(err){
        res.status(403).json({message:"token expired"})

    }

}

async function register(req,res){
    const {name,email,password} = req.body 
    const hashpassword =  await bcrypt.hash(password,10)
    
    const user = new model({
        name,
        email,
        password:hashpassword
    })

    await user.save()
    res.json({message:"user registered succesfully"})
}

async function login(req,res){
    const {email,password} = req.body 

    const user1 = await user.findOne({email})

    if(!user1){
        res.status(404).json({message:"invalid user"})
    }

    const validpassword = await bcrypt.compare(password,user.password)

    if(!validpassword){
        res.status(404).json({message:"no password  found"})
    }

    const accessToken = signAceessToken(user)
    const refreshToken = signRefreshToken(user)
    user.refreshToken = refreshToken
    await user.save()
  res.json({
    message:"Login successful",
    accessToken,
    refreshToken
  })

}

module.exports = {login,register,refresh}