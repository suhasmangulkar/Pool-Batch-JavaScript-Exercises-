//Arrow function without parameters
const greet = () => {
    console.log("Good morning from arrow function without parameters");
}
greet();

//Arrow function with one parameter
const greetUser1 = (userName, city) => {
    console.log("Good morning "+userName+city+" from arrow function with one parameter");
}

greetUser1("Rahul","Banglore");

//Arrow function with one parameter (without paranthesis)(work for only single argument)
const greetUser2 = userName => {
   console.log("Good morning "+userName+" from arrow function with one parameter(without paranthesis)"); 
}

greetUser2("Sachin");

const greetUser3 = (userName = "Guest") => {
   console.log("Good morning "+userName+" from arrow function with one parameter(without paranthesis)"); 
}

greetUser3();

const greetU = (uName) => console.log("Hi "+uName);
greetU("Dhoni");

const greetU1 = uName => console.log("Hi "+uName);
console.log(greetU1("Pant"));