/*If-Else Exercises 
Concept: if-else statements allow conditional execution of code based on whether a 
condition evaluates to true or false. */

//1. Check Even or Odd Write a program that takes a number as input and prints 
//whether it is even or odd. Hint: Use the modulo operator (%) to check divisibility by 

function EvenOdd(num){
  if(num%2 == 0)
    console.log(num+" is even number");
  else
    console.log(num+" is odd number");
}

EvenOdd(58);

//Output:

//58 is even number