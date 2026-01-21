 const jwt = require("jsonwebtoken");
 const bcrypt = require("bcrypt");
 const {jwt_admin} = require("../config.js");


 async function adminauth(req,res,next){
    const token= req.headers.token;
    const decode = jwt.verify(token, jwt_admin);
    if(decode){
       req.userid = decode.id;
      next();
    }
    else{
      res.status(403).json({message:"invalid token"})
    }

 }



 module.exports = {
  adminauth : adminauth
 }