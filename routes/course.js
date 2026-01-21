const {Router} = require("express")
const courserouter = Router();
const {userauth} = require("../middlewares/usermw");
const {coursemodel, purchasemodel} = require("../db.js")

courserouter.get("/allcourses", async function(req,res){

const courses = await coursemodel.find({});

res.json({courses: courses});
})

courserouter.post("/purchase",userauth,async function(req,res){
    const userid = req.userid;
    const courseid = req.body.courseid;
    await purchasemodel.create({
        userid:userid,
        courseid:courseid
    })

    res.json({message:"you have purchased the course"})
})


module.exports = {
    courserouter : courserouter
};