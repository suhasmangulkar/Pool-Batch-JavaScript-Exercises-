//6. Larger Number Create a program that takes two numbers as input and prints which 
//one is larger or if they are equal. Hint: Use if-else to compare the numbers with >, <, 
//and ===.

function LargeNumber(num1,num2){
    if(num1 > num2)
        console.log(num1+" is Large number");
    else if(num1 < num2)
        console.log(num2+" is Large number");
    else if(num1===num2)
        console.log(num1+" and "+num2+" both are equal numbers");
};

LargeNumber(100,100);