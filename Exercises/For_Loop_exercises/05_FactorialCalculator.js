//5. Factorial Calculator Write a program to calculate the factorial of a given number 
//using a for loop. Hint: Multiply the loop counter with a running product.

let fact = 1;
let num = 6;
for(let i=1; i<=num; i++)
{
    fact = fact * i;
}
console.log(fact);