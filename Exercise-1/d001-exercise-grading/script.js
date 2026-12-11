function determineGrade(score) {
     if (typeof score !== "number" &&  Number.isNaN(score) && score < 0 && score > 100) {
    return null }
    let grade;

    if (score >= 95) 
        grade = "A+";
        else if  (score >=90 ) {
         score="A";
    }   else if (score >=80 && score < 90 ) {
         score="B";
    }   else if (score >=70 && score < 80 ) {
        score="C";
    }   else if (score >=60 && score < 70 ) {
         score="D";
    }   else ( score < 60 ) 
         score="F";
    
    return "Score " + score + ": " + grade;
}

const testScores = [90, 89, 80, 79, 70, 69, 60, 59, -1, 101, "eighty"];


for (const score of testScores) {
  console.log(determineGrade(score));
}

console.log(determineGrade(95));
console.log(determineGrade(94.5));
console.log(determineGrade(89.5));
console.log(determineGrade(59.5));
console.log(determineGrade(100.5));
console.log(determineGrade("85"));
