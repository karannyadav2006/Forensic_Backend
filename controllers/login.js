import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import User from "../models/User.js";

export const login = async(req,res)=>{

  try{

    const {email,password} = req.body;

    const user = await User.findOne({email});

    if(!user){
      return res.status(404).json({
        message:"User not found"
      })
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if(!isMatch){
      return res.status(401).json({
        message:"Invalid Password"
      })
    }

    const token = jwt.sign(
      {
        id:user._id,
        role:user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn:"7d"
      }
    );

    res.status(200).json({
      success:true,
      token,
      user
    })

  }
  catch(error){
    res.status(500).json({
      message:error.message
    })
  }

}