const fs = require('fs')
const pdf = require('pdf-parse')
const skillextractor = require("../utils/skillextractor")
const resume = require("../models/resumemodel")
const jobmatch = require('../utils/jobmatcher')

async function getresumehistory(req,res){
    const Resume = await resume.find()
    res.json(Resume)
}

async function deleteResume(rq,res) {
try{
    const {id} = req.params 
    const resume = await resume.findById(id)
    if(!resume){
        return res.status(404).json({message:"resume not found"})
    }
    await resume.findByIdAndDelete(id)

    res.json({message:"resume deleted successfully"})
}catch(error){
    res.status(500).json({message:"server error"})

}   
}

async function uploadResume(req,res){
    const file = req.file
    if(!file){
        return res.status(404).json({
            messege : "file not found"
        })
    
    const buffer = fs.readFileSync(file.path)
    const data = await pdf(buffer)
    const text = data.text 
    const detectedskills = skillextractor(text)
    const missingskills = requiredskills.filter(skills=>!detectedskills.includes(skills))
    const natural = require("natural")

const jobmatching = jobmatch(text,jobdescription)
    const requiredSkills = [
"javascript",
"node.js",
"react",
"docker",
"aws"
]

const score = Math.round(
 (detectedSkills.length / requiredSkills.length) * 100
)
    const resumes = new resume({
         fileName: file.filename,

        skillsFound: detectedSkills,

        missingSkills: missingSkills,

        score: score,

        jobMatchScore: matchScore
    })

    await resumes.save()
    res.json({
        message : " resume uploaded and text extracted",
        skills : detectedskills,
        missingskill : missingskills,
        scores : score,
        text : text.substring(0,500)

    })
        
    }
}

module.exports = {uploadResume,getresumehistory,deleteResume}