const jwt = require("jsonwebtoken");
const userModel = require("../model/user.model");
const bcrypt = require("bcrypt");

async function registerController(req, res) {
  const { username, email, password } = req.body;

  const isEmailExist = await userModel.findOne({
    email
  });

  if (isEmailExist){
    return res.status(409).json({
      message: "this email is alredy exists",
    });
  }

  const passwordConvert = await bcrypt.hash(password, 10);

  const user = await userModel.create({
    username,
    email,
    password:passwordConvert,
  });


const token = jwt.sign({
  id:user._id,
  email:user.email
},process.env.JWT_SECRET)


res.cookie("jwtToken",token);


res.status(201).json({
    message:"user register successfully",
    user
})
 
}

async function loginController(req,res){

  const{username,email,password} = req.body;

  const user = await userModel.findOne({
    $or:[
        {username:username},
        {email:email}
    ]
  })

  if(!user){
      res.status(403).json({
        message:"user note found"
      })
          }

const passCompare = await bcrypt.compare(password,user.password);


 if(!passCompare){
    res.status(401).json({
        message:"password invalid"
    })
 }

const token = jwt.sign({
   
    id:user._id,
    email:user.email
     
},process.env.JWT_SECRET)

res.cookie("jwtToken",token);


res.status(200).json({
    message:"you'r logged In"
})

















}



module.exports = {
  registerController,
  loginController

};
