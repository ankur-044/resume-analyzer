const express = require('express')

const router = express.Router()

const controller = require("../controller/usercontroller")

const auth = require("../middleware/authmiddleware")

const admin = require("../middleware/adminmiddleware")

router.post('/register',controller.register)

router.post('/login',controller.login)


router.post("/refresh",controller.refresh)

module.exports = router  