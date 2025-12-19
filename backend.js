const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();
const app = express();

app.use(express.json());



const url = "mongodb://localhost:27017/DB1";



//connect to mongodb.
mongoose.connect(url)
    .then(() => {
        console.log("MongoDB connected");
    })
    .catch((err) => {
        console.log("error MongoDB does not connected");
    });





app.use("/",router);


app.listen(3000, () => {
    console.log("Server is running on port 3000");
});
    