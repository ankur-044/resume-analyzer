const express = require('express')
const router = express.Router()

const upload = require('../middleware/uploadmiddleware')
const resumecontroller = require('../controller/resumeController')
const authmiddleware = require('../middleware/authmiddleware')
const admin = require('../middleware/adminmiddleware')

router.get('/history',authmiddleware,resumecontroller.getresumehistory)

router.post('/upload',authmiddleware,upload.single("resume"),resumecontroller.uploadResume)

router.post('/delete/:id',authmiddleware,admin,resumecontroller.deleteResume)

module.exports = router 