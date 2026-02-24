//2. Sum of First N Numbers Create a program that calculates the sum of numbers 
//from 1 to a user-defined number n. Hint: Use a variable to accumulate the sum 
//inside the loop.

function SumOfNNumbers(num){
    let sum = 0;
    for(let i=1;i<=num;i++)
    {
        sum = num * (num + 1) / 2;
    }
    console.log("Sum of First N Numbers is:"+sum);
}

SumOfNNumbers(10);