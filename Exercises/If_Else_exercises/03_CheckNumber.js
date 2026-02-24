//3. Positive, Negative, or Zero Write a program that checks if a number is positive, 
//negative, or zero and prints the result. Hint: Use if, else if, and else to cover all cases.

function CheckNumber(num){
  if(num > 0)
    console.log(num+" is positive number");
  else if(num < 0)
    console.log(num+" is negative number");
  else
    console.log(num+" is zero number")
}

CheckNumber(-10);

//Output:

//-10 is negative number