//8. Reverse String Write a program to print a string’s characters in reverse order using a 
//for loop. Hint: Start the loop from the last index (string.length - 1) and decrement.

function ReverseString(input){
    for(let i=input.length-1; i>=0; i--)
    {
        console.log(input[i]);
    }
}
ReverseString("Sachin");
//-------------------------------------------
const reverseString = reverse => {
    for(let i=reverse.length-1; i>=0; i--)
        console.log(reverse[i]);
}
reverseString("Dhoni");