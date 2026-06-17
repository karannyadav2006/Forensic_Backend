import User from "../model/User.js";
import bcrypt from "bcryptjs";

export const register = async(req,res)=>{
  try{

    const {
      fullName,
      email,
      phone,
      organization,
      specialization,
      password,
      confirmPassword
    } = req.body;

    if(password !== confirmPassword){
      return res.status(400).json({
        message:"Passwords do not match"
      })
    }

    const existingUser = await User.findOne({
      email
    });

    if(existingUser){
      return res.status(400).json({
        message:"Email already exists"
      })
    }

    const hashedPassword = await bcrypt.hash(password,10);

    const user = await User.create({
      fullName,
      email,
      phone,
      organization,
      specialization,
      password:hashedPassword
    });

    res.status(201).json({
      success:true,
      message:"Registration Successful"
    })

  }
  catch(error){
    res.status(500).json({
      message:error.message
    })
  }
}