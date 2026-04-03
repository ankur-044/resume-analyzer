const joi = require('joi')

const registerschema = joi.object({
    name: joi.string().min(3).max(50).required(),
    email: joi.string().email().required(),
    passsword:joi.string().min(6).max(20).required()
})

const loginschema = joi.object({
    email:joi.string().email().required(),
    passsword:joi.string().min(6).max(20).required()
})

module.exports = {registerschema,loginschema}