import { Response } from "express";
import { redis } from "../utils/redis";
import userModel from "../models/userModel";


//get user by id 
export const getUserById = async ( id: string, res: Response ) => {
    const userJson = await redis.get(id);
    if(userJson) {
        //parse: string to object - bcz in redis user is stored as string but we need object
        const user = JSON.parse(userJson);
        res.status(200).json({
        success: true,
        user,
    })
    }else{
        return res.status(404).json({ success: false, message: "User not found" });
    }
}

// get all users
export const getAllUsersService = async (res: Response) => {
    const users = await userModel.find().sort({createdAt: - 1});

    res.status(201).json({
        success: true, 
        users,
    })
}

// update user role 
export const updateUserRoleService = async (res: Response, id: string, role: string) => {
    const user = await userModel.findByIdAndUpdate(id, {role}, {new: true});

    res.status(201).json({
        success: true,
        user,
    })
}