import mongoose, {Schema} from "mongoose"
import bcrypt from "bcrypt"
import dotenv from "dotenv";
import jwt from "jsonwebtoken";


const userSchema = new Schema(
  {
    fullName : {
      type : String,
      required : true,
    },
    email : {
      type : String,
      required : true,
      unique : true
    },
    password : {
      type : String,
      required : true
    }
  },
  {
  timestamps : true
})

userSchema.pre("save", async function (next){
  if(!this.isModified("password")) return

  this.password = await bcrypt.hash(this.password, 10)
  next()
})

userSchema.methods.validatePassword = async function (password){

  console.log("password :",password);
  console.log("this password",this.password)
  if(!this.password) return false
return await bcrypt.compare(password, this.password);
}

userSchema.methods.generateAccessToken = async function () {
  console.log("access token generating")
  return await jwt.sign(
    {
      _Id: this._id,
      fullName: this.fullName,
      email: this.email,
    },
    process.env.ACCESS_TOKEN_SECRET,
    {
      expiresIn: process.env.ACCESS_TOKEN_EXPIRY,
    }
  );
}

export const User = mongoose.model("User", userSchema)