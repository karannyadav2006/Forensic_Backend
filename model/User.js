import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  fullName:{
    type:String,
    required:true,
    trim:true
  },

  email:{
    type:String,
    required:true,
    unique:true,
    lowercase:true
  },

  phone:{
    type:String,
    required:true,
    unique:true
  },

  organization:{
    type:String,
    required:true
  },

  specialization:{
    type:String,
    required:true
  },

  password:{
    type:String,
    required:true
  },

  role:{
    type:String,
    enum:["Admin","User"],
    default:"User"
  }

},{
  timestamps:true
})

export default mongoose.model("User",userSchema);