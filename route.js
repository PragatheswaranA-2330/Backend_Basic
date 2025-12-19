/*Review Questions
Click on the questions to see answers

5.   Which API is best for partial update?
PUT /users/:id

PATCH /users/:id

POST /users/:id

GET /users/:id


7.   What does Schema.Types.ObjectId represent?
UUID

Mongo primary key

BSON ObjectId reference

Auto‑increment ID


8.   What is returned by Model.find()?
Single document

Cursor

Array of docs

Promise of cursor


21.   What happens if token expires?
Silent fail

verify throws error

Token refresh auto

Payload null


23.   What happens if next() is not called in middleware?
Request retries

Response auto‑ends

Request hangs

Error thrown


1.   What does this middleware do? app.use('/api', router);
Prefix routes

Protect routes

Cache routes

Validate schema


2.   What does this return if user not found? const user = await User.findById(id);
Error

false

null

undefined


3.   Which middleware will run for all HTTP methods?
app.get()

app.post()

app.use()

router.get()


4.   What is the difference between res.send() and res.json()?
No difference at all

res.json() stringifies objects explicitly

res.send() cannot send objects

res.json() sends HTML


6.   What is the default _id type?
String

Number

ObjectId

UUID


9.   What is the output? async function f(){ return Promise.resolve(5); } f().then(console.log);
Promise

undefined

5

Error


10.   Which query updates multiple docs by default?
updateOne

findOneAndUpdate

updateMany

replaceOne


11.   What does required: true enforce?
DB constraint

Schema validation only

Index creation

Unique check


12.   What does this code return? const users = await User.find();
One user

All users

User count

Deleted users


13.   What does === check?
Value only

Type only

Value and type

Reference only


14.   What is the purpose of process.env.PORT?
Hardcoded port

OS port mapping

Environment‑specific port

Express default


15.   What is wrong in this middleware? app.use((req,res)=>{ console.log(req.method); });
Syntax error

Missing next() or response

Wrong app.use

Console not allowed


16.   What happens if res.send() is missing?
Auto response

Request hangs

Error thrown

Retry


17.   Which status for forbidden access?
401

403

404

500


18.   Correct way to catch async error?
try/catch outside

.catch() on call

try/catch inside async

B and C


19.   What does arguments refer to?
Array

Object

Function params object

Global variable


20.   Which Mongoose method deletes a document by ID?
removeById()

delete()

findByIdAndDelete()

drop()


22.   What does mongoose.model() do?
Creates a database

Creates a schema

Creates a collection from schema

Deletes a collection


24.   What does express.json() do?
Parses cookies

Parses URL params

Parses JSON body

Parses headers


25.   What is returned by findByIdAndDelete()?
Deleted doc

Boolean

Count

Null always


26.   What is returned by res.json()?
Promise

String

Response object

JSON only


27.   What does jwt.verify() do?
Decodes token only

Validates signature & expiry

Generates token

Hashes payload


28.   Which option enables timestamps?
{ createdAt:true }

{ timestamps:true }

{ time:true }

{ autoTime:true }


29.   What does next() do in auth middleware?
Sends response

Ends request

Passes control

Decodes token


30.   Why use Router instead of app?
Performance

Modular routing

Security

Caching*/






const express = require('express');
const app = express();
const router = express.Router();

const port = 5000;
function auth(req,res,next){

}

function getuser(req, res) {
    console.log("get user called");
    res.send("User fetched successfully");
}

router.get("/get",getuser);


app.use("/",router);

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
