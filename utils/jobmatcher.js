const natural = require("natural")

function calculateMatchScore(resumeText, jobDescription){

    const tfidf = new natural.TfIdf()

    tfidf.addDocument(resumeText)
    tfidf.addDocument(jobDescription)

    let score = 0

    tfidf.tfidfs(jobDescription, function(i, measure){
        score = measure
    })

    return Math.round(score * 100)
}

module.exports = calculateMatchScore