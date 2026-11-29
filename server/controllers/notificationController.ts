import NotificationModel from "../models/notificationModel";
import ErrorHandler from "../utils/ErrorHandler"
import { catchAsyncError } from "../middleware/catchAsyncErrors"
import { NextFunction, Request, Response } from "express"

//get notifications
export const getNotifications = catchAsyncError(async(req: Request, res: Response, next: NextFunction) => {
    try {
        const notications = await NotificationModel.find().sort({createdAt: -1});

        res.status(200).json({
            success: true,
            notications
        })
    } catch (error: any) {
         return next(new ErrorHandler(error.message, 500)) 
    }
});