//9. Fibonacci Sequence Print the first n numbers of the Fibonacci sequence (e.g., 0, 1, 
//1, 2, 3, 5, …). Hint: Use variables to track the previous two numbers and update 
//them in the loop.
let num = 6;
let left = 0, right = 1, next;
for(let i=0;i<=num;i++)
{
    console.log(left+" ");
    next = left + right;
    left = right;
    right = next;
}