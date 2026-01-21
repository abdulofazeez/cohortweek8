const {Router} = require("express");
const {adminmodel, coursemodel} = require("../db");
const jwt = require("jsonwebtoken");
const {jwt_admin} = require("../config.js");
const {adminauth} = require("../middlewares/adminmw")
const mongoose = require("mongoose");

const adminrouter = Router();

adminrouter.post("/signup", async function(req,res){
const email= req.body.email;
    const password = req.body.password;
    const name = req.body.name;
try{
    var created = await adminmodel.create({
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

adminrouter.post("/signin", async function(req,res){
 const email= req.body.email;
    const password = req.body.password;

    const admin = await adminmodel.findOne({
        email:email,
        password:password
    })

    if(admin){

        const token = jwt.sign({id:admin._id},jwt_admin);
        res.json({"token" : token})
    }

    else{
        res.status(403).json({error :"incorrect credentials"});
    }
    
})

adminrouter.post("/course", adminauth, async function(req,res){
    const {title, description, price} = req.body;
    adminid = req.userid;
    const course = await coursemodel.create({
        title:title,
        description:description,
        price:price,
        creatorid:adminid
    })

    if(course){
        res.json(({
            message:"course created",
            courseid:course._id
        }))
    }
})

adminrouter.put("/course", adminauth, async function(req,res){
    const userid = req.userid;
    const {courseid, title, description,price} = req.body
/* 
    // --- DEBUGGING LOGS ---
    console.log("Incoming req.body:", req.body);
    console.log("User ID from token:", userid);
    console.log("Course ID to find:", courseid);
    // ---------------------- */

    const course = await coursemodel.updateOne({
        _id:courseid,
        creatorid:userid
        
    },
    {
        title:title,
        description:description,
        price:price
    })
    if (course.matchedCount > 0) {
        res.json({
            message: "course updated",
            courseid: courseid 
        });
    } else {
        res.status(403).json({
            message: "Update failed. Course not found or you are not the creator."
        });
    }
})

adminrouter.get("/course/bulk", adminauth, async function(req,res){
    const adminid = req.userid;

    const courses = await coursemodel.find({
        creatorid:adminid
    });

    res.json({courses : courses});

})


module.exports = {
    adminrouter : adminrouter
};