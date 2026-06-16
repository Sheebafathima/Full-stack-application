const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "1234", // your password
  database: "internshipdb"
});

db.connect((err)=>{
  if(err){
    console.log(err);
  }else{
    console.log("MySQL Connected");
  }
});

app.get("/users",(req,res)=>{

  db.query(
    "SELECT * FROM users",
    (err,result)=>{
      if(err){
        res.send(err);
      }else{
        res.json(result);
      }
    }
  );

});

app.listen(5002,()=>{
  console.log("Server Running on Port 5002");
});