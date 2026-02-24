//7. Array Sum Given an array of numbers (e.g., [1, 2, 3, 4, 5]), calculate the sum of all 
//elements using a for loop. Hint: Access array elements with array[i] and add to a 
//sum variable.

arr = [1, 2, 3, 4, 5];
let sum = 0;
for(let i=0; i<arr.length;i++)
{
    sum = sum + arr[i];
}
console.log(sum);