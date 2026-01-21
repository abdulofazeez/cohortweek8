 const jwt = require("jsonwebtoken");
 const bcrypt = require("bcrypt");
 const {jwt_user} = require("../config.js");


 async function userauth(req,res,next){
    const token= req.headers.token;
    const decode = jwt.verify(token, jwt_user);
    if(decode){
       req.userid = decode.id;
      next();
    }
    else{
      res.status(403).json({message:"invalid token"})
    }

 }



 module.exports = {
  userauth:userauth
 }