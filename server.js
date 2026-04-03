



const express = require('express')
require('dotenv').config()
const app = express()
const mongodb = require('./config/db')

app.use(express.json())

const resumeroutes = require('./routes/resumeroutes')
const authroutes = require('./routes/authroutes')

app.use('/api/resume',resumeroutes)
app.use('/api/auth',authroutes)

mongodb()

const PORT = process.env.PORT
app.listen(PORT,()=>{
    console.log("server is running")
})