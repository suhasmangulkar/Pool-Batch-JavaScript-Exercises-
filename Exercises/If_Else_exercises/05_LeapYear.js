//5. Leap Year Checker Write a program to determine if a given year is a leap year 
//(divisible by 4, but not 100 unless also divisible by 400). Hint: Combine conditions 
//using logical operators (&&, ||).

function LeapYear(year){
  if(year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0))
    console.log("Entered "+year+" is a leap year");
  else
    console.log("Entered "+year+" is not a leap year");
}

LeapYear(2000);

//Output:

//Entered 2000 is a leap year