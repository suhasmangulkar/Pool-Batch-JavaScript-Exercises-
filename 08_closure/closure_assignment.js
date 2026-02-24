//Create a createTimer() function that returns a function 
// which logs how many times it has been called.
/*
function createTimer(){
    let times = 0;

    function timer(){
        times++;
        console.log("Timer count:"+times);
    }
    
    return timer;
}

const timer = createTimer();
timer();
timer();
timer();*/
//------------------------------------------------------------------

//using arrow and IIFE function
const timer = ( () => {
    let time = 0;
    return () => {
        time++;
        console.log("Timer count is:"+time);
    }
})();

timer();
timer();