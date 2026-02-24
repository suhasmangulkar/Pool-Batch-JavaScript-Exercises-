//3. Count Digits Write a program to count the number of digits in a positive integer. 
//Hint: Divide the number by 10 in each iteration until it becomes 0.
let num = 1250;
let count = 0;
while(num > 0)
{
    num /= 10;
    count++;
}
console.log(count);