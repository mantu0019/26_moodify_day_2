const express = require("express");
const app = express()
const cookieParser = require("cookie-parser");
const userRouter = require("../src/routes/user.route")

app.use(cookieParser())
app.use(express.json())

app.use("/api/auth",userRouter)

 


app.get("/",(req,res)=>{
    res.send("hello")



})

 



module.exports = app;





