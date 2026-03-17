const express = require("express")
const cors = require("cors");
const jwt = require("jsonwebtoken")
const {authMiddleware} = require("./middleware")
const path = require("path")

const app = express();

app.use(cors());
app.use(express.json());

//dbs user and notes
const notes = [];
const users = [{
    username: "om",
    password: "12345"
}];

//signup
app.post("/signup", function(req, res){
    const username = req.body.username;
    const password = req.body.password;

    const userExists = users.find(user => user.username === username);
    if(userExists){
        res.status(403).json({
            message: "User already exists"
        })
        return;
    }

    users.push({
        username: username,
        password: password
    })

    res.json({
        message: "You are signed up"
    })
})

// sign in
app.post("/signin", function(req, res){
    const username = req.body.username;
    const password = req.body.password;

    const userExists = users.find(user => user.username === username && user.password === password)
    if(!userExists){
        res.status(403).json({
            message: "User doesnt exist. Signup"
        })
        return ;
    }

    const token = jwt.sign({
        username: username
    }, "om123"); // encrypt using key

    res.json({
        token: token
    })
})

//add notes to db
app.post("/notes", authMiddleware, function(req, res){
    
    const username = req.username
    // push to db
    const note = req.body.note;
    notes.push({note, username});

    res.json({message: "Done"});
})

//get notes from db
app.get("/notes", authMiddleware, function(req,res){

    const username = req.username
    //send only user notes
    const userNotes = notes.filter(note => note.username === username)

    res.json({
        notes: userNotes
    });
})


const frontendPath = path.join(__dirname, "frontend");
// frontend page to add notes
app.get("/", function(req,res){
    res.sendFile(path.join(frontendPath, "index.html"))
})

app.get("/signup", function(req,res){
    res.sendFile(path.join(frontendPath, "signup.html"))
})

app.get("/signin", function(req,res){
    res.sendFile(path.join(frontendPath, "signin.html"))
})

app.listen(3000);