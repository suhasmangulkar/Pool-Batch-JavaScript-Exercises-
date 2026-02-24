//4. Grade Calculator Take a test score (0-100) as input and print the corresponding 
//letter grade: A (90-100), B (80-89), C (70-79), D (60-69), F (below 60). Hint: Chain else 
//if statements for each grade range.

function GradeCalculator(testScore){
  if(testScore >= 90 && testScore <=100)
    console.log("Grade: A (90-100)");
  else if(testScore >= 80 && testScore <= 89)
    console.log("Grade: B (80-89)");
  else if(testScore >= 70 && testScore <= 79)
    console.log("Grade: C (70-79)");
  else if(testScore >= 60 && testScore <= 69)
    console.log("Grade: D (60-69)");
  else if(testScore < 60)
    console.log("Grade: F (below 60)");
  else if(testScore > 100 || testScore <= 0)
    console.log("Enter a valid test score");
}

GradeCalculator(70);

//Output:

//Grade: C (70-79)