const express = require('express');
const app = express();

app.use(express.json()); // middle ware to parse JSON bodies

const data =[ {
    id: 1,
    name: "Pragathes",
    age: 25,
    city: "Tirupattur"
},{
    id: 2,
    name: "Yuva",
    age: 27,
    city: "Bangalore"
},{
    id: 3,
    name: "Arun",
    age: 30,
    city: "Mumbai"
},{
    id: 4,
    name: "sam",
    age: 24,
    city: "Chennai"
}];
let nextId = 5;

const port = 3000;

app.get('/user',(req,res) =>{
    res.json({message:"successfully verified",data});
});



app.post('/user',(req,res) => {
    const {name, age, city} = req.body;

    const postdata = {
        id : nextId++,
        name,
        age,
        city
    };
   
    data.push(postdata); //postdata la push pandrom

    res.json(postdata); //display pannum postdata va
    
});

app.get('/user/:id',(req,res)=>{
    const {id} = req.params;
    const newuser = data.find(num => num.id == id);
    res.json(newuser);
});

app.delete('/user/:id',(req,res)=>{////
    const {id} = req.params;
    const ofdata = data.findIndex(num => num.id != parseInt(id));
    
    
    if(index === -1){
        return res.status(404).json({ message: "User not found" });
    }

    const deletedUser = data.splice(index, 1);////////
    res.json(deletedUser[0]);//////

});

app.put('/user/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const {name, age, city} = req.body;
    const index = data.findIndex(u => u.id == userId);

    if (index === -1) {
        return res.status(404).json({ message: "User not found" });
    }


    data[index] = {
        id : userId,
        name,
        age: age === "" ? null : parseInt(age),
        city
    };

    res.status(200).json(data[index]);
});

app.listen(port,() =>{
    console.log(`Server is running on http://localhost:${port}`);
});