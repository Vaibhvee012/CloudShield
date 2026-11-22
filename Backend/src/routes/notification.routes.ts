
import { Router } from "express";
import { authenticate } from "../middleware/auth.middleware";
import { sendTestNotification } from "../controllers/notification.controller";

const router = Router();

router.post("/test", authenticate, sendTestNotification);

export default router;
