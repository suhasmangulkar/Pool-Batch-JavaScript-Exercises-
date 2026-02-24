//9. Vowel Checker Write a program that takes a single character as input and prints 
//whether it is a vowel (a, e, i, o, u) or a consonant. Hint: Use multiple conditions with 
//|| in the if statement.

function VowelChecker(ch){
    if(ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u')
        console.log(ch+" is a vowel");
    else
        console.log(ch+" is a consonent");
}

VowelChecker("a");