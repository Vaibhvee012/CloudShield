import { Router, Response } from "express";
import {
  register,
  login,
} from "../controllers/auth.controller";
import {
  authenticate,
  AuthRequest,
} from "../middleware/auth.middleware";
import {
  loginRateLimiter,
  registerRateLimiter,
} from "../middleware/authRateLimit";

const router = Router();

router.post("/register", registerRateLimiter, register);

router.post("/login", loginRateLimiter, login);

router.get("/me", authenticate, (req: AuthRequest, res: Response) => {
  res.json({
    success: true,
    message: "Authentication successful",
    user: req.user,
  });
});

export default router;
