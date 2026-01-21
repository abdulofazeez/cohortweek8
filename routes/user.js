const {Router} = require("express");
const { usermodel, purchasemodel } = require("../db");
 const jwt = require("jsonwebtoken");
 const jwt_user = "usersecret";
 const bcrypt = require("bcrypt");
const userrouter = Router();
const {userauth} =require("../middlewares/usermw.js");

userrouter.post("/signup", async function(req,res){
    const email= req.body.email;
    const password = req.body.password;
    const name = req.body.name;
try{
    var created = await usermodel.create({
        email :email,
        password:password,
        name:name
    })
}
catch(e){
    res.json({message: "couldnt create entry"});
}

if(created){
    res.json({message:"youre signed up"});
}

})

userrouter.post("/signin", async function(req,res){
    const email= req.body.email;
    const password = req.body.password;

    const user = await usermodel.findOne({
        email:email,
        password:password
    })

    if(user){

        const token = jwt.sign({id:user._id},jwt_user);
        res.json({"token" : token})
    }

    else{
        res.status(403).json({error :"incorrect credentials"});
    }
    
})

userrouter.get("/mycourses",userauth,async function(req,res){
    const userid = req.userid;
    const courses = await purchasemodel.find({
        userid : userid
    })

    res.json({
        courses
    })
})

module.exports = {
    userrouter : userrouter
};