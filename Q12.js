Promise.all([
    fetch("https://jsonplaceholder.typicode.com/users").then(res => res.json()),
    fetch("https://jsonplaceholder.typicode.com/posts").then(res => res.json())
])
.then(([users, posts]) => {
    console.log("Total Users:", users.length);
    console.log("Total Posts:", posts.length);
})
.catch(error => console.log(error));