fetch("https://jsonplaceholder.typicode.com/posts/1")
    .then(response => {
        if(!response.ok)
            throw new error("Network response was not ok");
        return response.json();//serilization - coverting response to json
    })
    .then(data =>{
        console.log("Post Title:", data.title);
        console.log("Post UserID:", data.userId);
    })
    .catch(error => {
        console.error("Error:", error.message);
    });
    