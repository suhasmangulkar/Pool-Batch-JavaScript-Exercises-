//10. TraAic Light Simulator Take a traAic light color ("red", "yellow", "green") as input and 
//print the action: "Stop", "Wait", or "Go". Hint: Use if-else to match the input string to 
//the correct action.

function TrafficLightSimulator(lightColor){
    if(lightColor === "red")
        console.log("Stop");
    else if(lightColor === "yellow")
        console.log("Wait");
    else if(lightColor === "green")
        console.log("Go")
};

TrafficLightSimulator("yellow");