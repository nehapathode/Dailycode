import e from "express";

import cors from "cors";
import  mongoose ,{  Schema ,model } from "mongoose";


const app=e();
app.use(cors());

const port=5000;

app.use(e.json());

async function Connection(){
let conn =await mongoose.connect("mongodb+srv://pathodeneha95_db_user:KlP27iAyPmBfGAgC@aws.wyreenf.mongodb.net/user_data")
if (conn) {
    console.log("Database connected successfully");
}
}
Connection();

let UserSchema = new Schema({
    username:String,
    password:String
})

const User =model('userdata' , UserSchema)



app.get("/",(req,res) =>
    {
    res.send("neha");
    let data =req.body;
    console.log("get data ");
});




app.post("/login" ,(req,res) =>
{
   
    res.send("data arrived");
    let username =req.body.username;
    let password =req.body.password;
    let users = new User({
        username:username,
        password:password

    })
    users.save();
});





app.listen(port ,()=>
{
    console.log("hellooo nehha");
});
