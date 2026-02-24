//------------CLOSURE USING Normal function----------------------
/*
function outer(){
    let count = 0;//private variable

    //function to increment the count
    function increment(){
        count++;
        console.log("Count is:"+count);
    }

    return increment; //return the inner function
}

const counter = outer();

console.log(typeof counter); //function

counter();
counter();
counter();*/
//----------------------------------------------------
//------------CLOSURE USING IIFE----------------------
/*
const counter = ( () => {
    let count = 0;
    return () => {
        count++;
        console.log("Count is: " + count);
    }
} )(); // IIFE to create closure

console.log(typeof counter); //function

counter();
counter();
counter();*/

const counter = ( () => {
    let count = 0;
    return () => {
        count++;
    }
})