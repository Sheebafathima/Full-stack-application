const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let users = [
  {
    id: 1,
    name: "Lamiya",
    email: "lamiya@gmail.com",
    age: 21
  }
];


// GET ALL USERS

app.get("/users", (req, res) => {
  res.json(users);
});


// ADD USER

app.post("/users", (req, res) => {

  const newUser = {
    id: users.length + 1,
    name: req.body.name,
    email: req.body.email,
    age: req.body.age
  };

  users.push(newUser);

  res.json({
    message: "User Added",
    user: newUser
  });

});


// UPDATE USER

app.put("/users/:id", (req, res) => {

  const id = parseInt(req.params.id);

  const user = users.find(u => u.id === id);

  if (!user) {
    return res.status(404).json({
      message: "User Not Found"
    });
  }

  user.name = req.body.name;
  user.email = req.body.email;
  user.age = req.body.age;

  res.json({
    message: "User Updated",
    user
  });

});


// DELETE USER

app.delete("/users/:id", (req, res) => {

  const id = parseInt(req.params.id);

  users = users.filter(u => u.id !== id);

  res.json({
    message: "User Deleted"
  });

});

// ADD USER TEST

app.get("/adduser", (req, res) => {

  users.push({
    id: 2,
    name: "Aisha",
    email: "aisha@gmail.com",
    age: 22
  });

  res.send("User Added");

});


// UPDATE USER TEST

app.get("/updateuser", (req, res) => {

  users[0].name = "Updated Lamiya";

  res.send("User Updated");

});


// DELETE USER TEST

app.get("/deleteuser", (req, res) => {

  users.pop();

  res.send("User Deleted");

});

app.listen(5000, () => {
  console.log("Server Running on Port 5000");
});