const mongoose = require("mongoose");
const {Schema, ObjectId} = require("mongoose");
const { string, number } = require("zod");

const userschema = new Schema({
    email : {type: string, unique:true},
    password : string,
    name : string

});

const courseschema = new Schema({
    title:string,
    description:string,
    price:number,
    creatorid:ObjectId
});

const adminschema = new Schema({
email : {type: string, unique:true},
    password : string,
    name : string
});

const purchaseschema = new Schema({
    userid:ObjectId,
    courseid:ObjectId
});

const usermodel = mongoose.model("users", userschema);
const adminmodel = mongoose.model("admins", adminschema);
const coursemodel = mongoose.model("courses", courseschema);
const purchasemodel = mongoose.model("purchases", purchaseschema);

module.exports = {
    usermodel:usermodel,
    coursemodel:coursemodel,
    adminmodel:adminmodel,
    purchasemodel:purchasemodel
    
}