
import { Router } from "express";
import { authenticate } from "../middleware/auth.middleware";

import {
  sendTestNotification,
  getNotificationPreferences,
  updateNotificationPreferences,
  getNotificationHistory,
} from "../controllers/notification.controller";

const router = Router();

router.get("/preferences", authenticate, getNotificationPreferences);
router.put("/preferences", authenticate, updateNotificationPreferences);
router.get("/history", authenticate, getNotificationHistory);

router.post("/test", authenticate, sendTestNotification);

export default router;
