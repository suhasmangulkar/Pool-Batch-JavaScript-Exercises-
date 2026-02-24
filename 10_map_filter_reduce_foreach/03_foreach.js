//forEach() - is used to iterate over each element in an array
// and perform an action, but unlike map(), it does not return a new array

const numbers = [1,2,3,4,5];

//using forEach() to print each number
numbers.forEach(num => {
    console.log(num);
})


numbers.forEach(num => {
    console.log("squares of numbers:"+num * num);
})

//sum of numbers
let sum = 0;
numbers.forEach(num => {
    sum = sum + num;
})
console.log("sum of numbers:"+sum);

//factorials of each number using map()
let fact = 1;
numbers.map(num => {
    fact = fact * num;
})
console.log("factorials:"+fact);

//using forEach to print even numbers
numbers.forEach(num => {
    if(num%2 === 0)
        console.log("Even numbers:"+num);
})

//from given array, for each number find square of each number using map, 
// and print only even numbers using filter
numbers.map(num => num * num).filter(num => {
    if(num%2 === 0)
        console.log(num);
});

