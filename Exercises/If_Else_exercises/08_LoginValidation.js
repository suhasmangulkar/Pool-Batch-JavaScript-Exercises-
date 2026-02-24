//8. Login Validation Create a program that checks if a username is "admin" and 
//password is "12345". Print "Access Granted" or "Access Denied". Hint: Use && to 
//check both conditions in an if statement.

function LoginValidation(username,password){
    if(username==="admin" && password==="12345")
        console.log("Access Granted");
    else
        console.log("Access Denied");
}

LoginValidation("admin","12354");