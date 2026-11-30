import express from "express";
import { authorizeRoles, isAuthenticated } from "../middleware/auth";
import { getNotifications, updateNotification } from "../controllers/notificationController";

const notificationRouter = express.Router();

notificationRouter.get("/get-all-notifications", isAuthenticated, authorizeRoles("admin"), getNotifications);
notificationRouter.get("/update-notifications/:id", isAuthenticated, authorizeRoles("admin"), updateNotification);

export default notificationRouter;