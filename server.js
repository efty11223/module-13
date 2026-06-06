const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) =>{
    res.send("Server running successfully");
})

app.get("/welcome", (req, res)=>{
    res.send("Welcome to Express Learning");
})

app.get("/student", (req, res)=>{
    res.json({

  "name": "John",

  "course": "MERN Stack",

  "batch": 13

})
})

app.get("/search", (req, res)=>{
    const {name, course}=req.query;
    res.json({
        name: name,
        course: course

    })
})

app.post("/register", (req, res)=>{
    const {name, email} = req.body;
    res.json({
        name : name,
        email: email
    })
})

app.post("/product/:id", (req, res)=>{
    const {id} = req.params;
    res.send(`The product ID is:${id}`);
})

app.post("/login", (req, res)=>{
    const username = req.headers["username"];
    const password = req.headers["password"];

    res.json({
        username: username,
        password: password
    })

})

app.listen(5000);