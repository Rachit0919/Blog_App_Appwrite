import {asyncHandler} from '../utils/asynchHandler.js'
import {ApiError} from '../utils/ApiError.js'
import {User} from '../models/users.models.js'
import{ApiResponse} from '../utils/ApiResponse.js'
import jwt from 'jsonwebtoken'
import mongoose from 'mongoose'

const generateAccessAndRefreshTokens = async(userId) =>{
    try {
        const user = await User.findById(userId)
        const refreshtoken = user.generateRefreshToken()
        const accessToken = user.generateAccessToken()

        user.refreshToken = refreshtoken
        await user.save({validateBeforeSave: false})

        return {refreshtoken, accessToken}

    } catch (error) {
        throw new ApiError(500, "Something went wrong while generating refresh and access tokens")
    }
}

const registerUser = asyncHandler(async(req, res) =>{

    const {fullname, email, username, password} = req.body

    if([fullname, email, username, password].some((field) => field.trim() ==="")){
        throw new ApiError(400, "All fields are required")
    }

})