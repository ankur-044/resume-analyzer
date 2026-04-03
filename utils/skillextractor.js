const skills = require('./skills')

function extractskills(text){
    const lowertext = text.toLowercase()
    const detectedskills = skills.filter(skills=>lowertext.includes(skills))
    return detectedskills
}


module.exports = extractskills