import NotificationModel from "../models/notificationModel";
import ErrorHandler from "../utils/ErrorHandler"
import { catchAsyncError } from "../middleware/catchAsyncErrors"
import { NextFunction, Request, Response } from "express"

//get notifications - for admin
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

//update notifications statud - for admin
export const updateNotification = catchAsyncError(async(req: Request, res: Response, next: NextFunction) => {
    try {
        const notification  = await NotificationModel.findById(req.params.id);
        if((!notification)){
            return next(new ErrorHandler("Notification not found", 404));
        }else{
            notification.status ? notification.status = 'read' : notification.status;
        }

        await notification?.save();
        
        const notifications = await NotificationModel.find().find().sort({createAt: -1});

        res.status(200).json({
            success: true,
            notifications,
        })
    } catch (error: any) {
         return next(new ErrorHandler(error.message, 400)) 
    }
});