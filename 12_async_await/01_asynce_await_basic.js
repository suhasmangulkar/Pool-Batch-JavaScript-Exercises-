async function getPostTitle(){
    try{
        const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
        const data = await response.json(); //serilization - converting response to json
        console.log("Post Title:", data.title);
    }
    catch(error){
        console.error("Error:", error.message);
    }
}
getPostTitle();