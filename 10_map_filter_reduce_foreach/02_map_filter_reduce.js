//map() - transforms each element of an array and retuns a new array
//filter() - filters elements based on a condition and returns a new array
//reduce() - reduces the array to a single value based on a reducer function

//map()
const numbers = [1,2,3,4,5];
const squares = numbers.map(num => num * num); //
console.log(squares);

//filter()
const marks = [45,89,67,34,90,56];
const passedMarks = marks.filter(marks => marks >= 60);
console.log(passedMarks);