//2. Sum Until Limit Create a program that keeps adding numbers (1, 2, 3, …) until the 
//sum exceeds a user-defined limit. Print the final sum. Hint: Use a while loop to 
//check if the sum is below the limit.
let i = 1;
let limit = 5;
let sum = 0;
while(i <= limit)
{
    sum = sum + i;
    i++;
}
console.log(sum);