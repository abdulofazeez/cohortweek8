const express = require("express");
const mongoose = require("mongoose");
const z = require("zod");
const jwt = require("jsonwebtoken");
const {userrouter} = require("./routes/user.js");
const {courserouter} = require("./routes/course.js");
const {adminrouter} = require("./routes/admin.js");
require("dotenv").config()

const app = express();
app.use(express.json());

app.use("/api/v1/user", userrouter);
app.use("/api/v1/course", courserouter);
app.use("/api/v1/admin", adminrouter);
async function main(){
    await mongoose.connect(process.env.mongourl)
    app.listen(3000);
    console.log("listening")
}





main()



