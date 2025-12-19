const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();
const jwt = require("jsonwebtoken");
const JWT_SECRET = "mysecretkey";
const bcrypt = require("bcrypt");

const url = "mongodb://localhost:27017/DB1";

const app = express();

app.use(express.json());

mongoose.connect(url)
    .then(() => {
        console.log("MongoDB connected");
    })
    .catch((err) => {
        console.log("error MongoDB does not connected");
    });


const authMiddleWare = (req,res,next) => {
    const authHeader = req.headers.authorization;
    const token1 = authHeader.split(" ")[1];
    try{
        req.user = jwt.verify(token1,JWT_SECRET);
        next();
    }
    catch {
        res.status(401).json({message: "Unauthorized"});
    }
};


const data = new mongoose.Schema({
    Roll_no :{
        type : Number,
        required : true,
        unique : true
        
    },

    name : {
        type : String,
        required : true
    },
    password :{
        type : String,
        required : true
    },

    age : {
        type : Number,
        required : true
    },

    city : {
        type : String,
        required : true
    }


});

 const Person = mongoose.model("PersonalFinal",data);
 

 
 router.post("/",async(req,res) => {
     try{
 
         const person = new Person(req.body);///////
         await person.save();
         res.status(201).json(person);
 
     }
     catch(err){
         res.status(400).json({error:err.message});
     }
     
 
  });
 
 
router.get("/", async(req,res) => {
     try{
 
         const person = await Person.find();
         res.status(201).json(person);
 
     }
     catch(err){
         res.status(400).json({error:err.message});
     }
     
 
  });


 ///get the data.
 router.get("/auth",authMiddleWare, async(req,res) => {
     try{
 
         const person = await Person.find();
         res.status(201).json(person);
 
     }
     catch(err){
         res.status(400).json({error:err.message});
     }
     
 
  });
 
 
 
 router.get("/:rollno", async(req,res) => {
     try{
 
         const person = await Person.findOne({Roll_no :Number(req.params.rollno)});
         res.status(201).json(person);
 
     }
     catch(err){
         res.status(400).json({error:err.message});
     }
     
 
  });
 
 
 router.post("/login", async(req,res) => {
     
     const{Roll_no} = req.body // client
     const user = await Person.findOne({Roll_no});
     
     if(!user){
         return res.status(401).json({message : "User not found"});
     }
     else{
         const token = jwt.sign({Roll_no},JWT_SECRET,{expiresIn: "1h"});
         res.json({token});
     }
    
 
  });
  // bcrypt........
  router.post("/register", async(req,res) => {
      try{
              const{Roll_no, name, password, age,city} = req.body // client
              const hashedPassword = await bcrypt.hash(password,10);
              const person = new Person({
              Roll_no,
              name,
              password :  hashedPassword,
              age,
              city
       });
      await person.save();
      res.status(201).json({message : "Register successfully"});
      }catch (err){
          res.status(500).json({error : err.message});
      }
      });

    //------login-----

    router.post("/login", async(req,res) => {
      try{
            const{ Roll_no, password } = req.body // client
            const user = await Person.findOne({ Roll_no });
            const isMatch = await bcrypt.compare(password,user.password);
            const token = jwt.sign({Roll_no},JWT_SECRET,{expiresIn: "1h"});
            res.json({token});
      }catch (err){
          res.status(500).json({error : err.message});
      }
    });
 
 router.delete("/:rollno",async(req,res) => {
     try{
 
         const deleteperson = await Person.findOneAndDelete({
             Roll_no :Number(req.params.rollno)
         });
 
         if(!deleteperson){
             return res.status(404).json({message: "Person not found"});
         }
         else{
             res.json({message : "Person deleted successfully"});
         }
 
     }
     catch(err){
         res.status(500).json({error:err.message});
     }
     
 
  });
 
 router.put("/:rollno", async(req,res) => {
     try{
 
         const updateperson = await Person.findOneAndUpdate({
             Roll_no :Number(req.params.rollno)},
             req.body,
             {new : true, runValidators : true}
 
         );
 
         if(!updateperson){
             return res.send("Person not found");
         }
         res.json({message : "Person Updated successfully"});//we put this statement in else also.
 
     }
     catch(err){
         res.status(500).json({error:err.message});
     }
 
  });

app.use("/",router);


app.listen(3000, () => {
    console.log("Server is running on port 3000");
});
    