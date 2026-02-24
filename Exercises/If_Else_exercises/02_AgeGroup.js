//2. Age Group Classifier Create a program that takes a person’s age as input and prints 
//whether they are a "Child" (0-12), "Teen" (13-19), or "Adult" (20+). Hint: Use multiple 
//if-else conditions to check age ranges.

function AgeGroup(age){
  if(age >= 0 && age <= 12)
    console.log("Given "+age+" is the age of a 'Child'");
  else if(age >= 13 && age <= 19)
    console.log("Given "+age+" is the age of a 'Teen'");
  else if(age > 20)
    console.log("Given "+age+" is the age of an 'Adult'");
  else if(age < 0)
    console.log("Given "+age+" is not valid age");
    
}

AgeGroup(19);

//Output:

//Given 19 is the age of a 'Teen'