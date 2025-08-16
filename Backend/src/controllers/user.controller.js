import {User} from "../models/user.model.js"
import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { asyncHandler } from "../utils/asyncHandler.js"


// generate access token
const generateToken = async (userId) => {
  try {
    
    const user = await User.findById(userId)
    
    const accessToken = await user.generateAccessToken()
    return accessToken
  } catch (error) {
    throw new ApiError(500, "Something went wrong while token generation!")
  }
}

// register user 
export const registerUser = asyncHandler(async(req, res)=>{
  const { fullName, email, password } = req.body

  if([fullName, email, password].some(field=> field.trim() === "")){
        throw new ApiError(400, "All fields are required !");
  }

  const finduser = await User.findOne({email})

  if(finduser){
    throw new ApiError(409, "User with this email already exists!");
  }
  const user = await User.create({
    fullName,
    email,
    password
  })

  // 
//  await user.save()

 const newUser = await User.findById(user._id)

 if(!newUser){
    throw new ApiError(500, "Something went wrong while creating user!");
 }

 return res
 .status(201)
 .json( new ApiResponse(201,
  newUser,
  "User created successfully"
 ))


})

// login user
export const loginUser = asyncHandler( async (req, res)=>{
  
  const {email, password} = req.body

  const user = await User.findOne({email})

  

  if(!user){
    throw new ApiError(400, "User with this email not found!")
  }

 const checkPasswordValidation = await user.validatePassword(password);


 if(!checkPasswordValidation){
    throw new ApiError(400, "Invalid credentials!");
 }

 const token = await generateToken(user._id)

 res.status(200)
 .json( new ApiResponse(200,user, "Logged in successfully!"))
})