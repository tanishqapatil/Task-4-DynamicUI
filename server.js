const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static("public"));

var users = [];

app.get("/", function(req, res) {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/api/users", function(req, res) {
    res.json(users);
});

app.post("/submit", function(req, res) {
    var name = req.body.name;
    var email = req.body.email;
    var age = parseInt(req.body.age);
    var password = req.body.password;
    
    if (!name || !email || !age || !password) {
        res.json({error: "All fields required"});
        return;
    }
    
    if (password.length < 8 || !/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
        res.json({error: "Password: 8+ chars, uppercase, number"});
        return;
    }
    
    if (age < 18 || age > 100) {
        res.json({error: "Age must be 18-100"});
        return;
    }
    
    users.push({ id: Date.now(), name: name, email: email, age: age });
    res.json({success: true});
});

app.post("/delete/:id", function(req, res) {
    var id = parseInt(req.params.id);
    users = users.filter(function(u) { return u.id !== id; });
    res.json({success: true});
});

app.listen(3000, function() {
    console.log("Server on http://localhost:3000");
});
