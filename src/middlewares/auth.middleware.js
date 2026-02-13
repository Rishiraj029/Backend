import {ApiError} from "../utils/ApiError.js"
import { asyncHandler } from "../utils/asyncHandler.js"
import jwt from "jsonwebtoken"
import { User } from "../models/user.model.js"


export const verifyJWT = asyncHandler(async(req, res, next) => {
  try {
    console.log("Cookies:", req.cookies)
    console.log("Auth Header:", req.header("Authorization"))
    
    const token = req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ", "")
  
    console.log("Token found:", token ? "Yes" : "No")
    
    if (!token) {
      throw new ApiError(401, "Unauthorized request")
    }
  
    const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET)
    console.log("Decoded token:", decodedToken)
  
   const user = await User.findById(decodedToken?._id).select(" -password -refreshToken")
  
   if (!user) {
    // next_Video: discuss about frontend
    throw new ApiError(401, "Invalid Access Token")
   }
    
     req.user = user;
     next()
     
  } catch (error) {
    throw new ApiError(401, error?.message || "Invalid Access token")
  }

})
