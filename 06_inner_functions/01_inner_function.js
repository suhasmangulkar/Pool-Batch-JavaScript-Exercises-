function outer(){
    let outerVar = "I am from outer function";

    function inner(){
        let innerVar = "I am from inner function";
        console.log(innerVar);//accessing inner function variable
        console.log(outerVar);//accessing outer function variable
    }
    inner();
    console.log(outerVar);
    //console.log(innerVar);//Error: innerVar is not defined
}

outer();
inner();//Error: inner is not defined