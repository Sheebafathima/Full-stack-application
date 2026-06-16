const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "1234",
  database: "internshipdb"
});

db.connect((err) => {
  if (err) {
    console.log("Connection Failed");
    console.log(err);
  } else {
    console.log("MySQL Connected Successfully");
  }
});

app.get("/users", (req, res) => {

  const sql = "SELECT * FROM users";

  db.query(sql, (err, result) => {

    if(err){
      console.log(err);
      res.send("Error");
    }else{
      res.json(result);
    }

  });

});

app.get("/test", (req, res) => {
  res.send("TEST ROUTE WORKING");
});

app.listen(5001, () => {
  console.log("Server Running on Port 5001");
});