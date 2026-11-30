import NotificationModel from "../models/notificationModel";
import ErrorHandler from "../utils/ErrorHandler"
import { catchAsyncError } from "../middleware/catchAsyncErrors"
import { NextFunction, Request, Response } from "express"
import cron from "node-cron"
import notificationModel from "../models/notificationModel";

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
        
        const notifications = await NotificationModel.find().sort({createAt: -1});

        res.status(200).json({
            success: true,
            notifications,
        })
    } catch (error: any) {
         return next(new ErrorHandler(error.message, 400)) 
    }
});

//delete notofication -- only for admin
cron.schedule("0 0 0 * * *",async () => { // 0 0 0 * * * means every day at midnight
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    //$lt means less than, so it will delete all the notifications which are read and created before 30 days
    await notificationModel.deleteMany({status: "read", createdAt : {$lt: thirtyDaysAgo}});
})