import { Router } from "express";
import { confirm2FA, googleLogin, init2FA, login, otpLogin, refresh, register, requestOtp, turnOff2FA } from "../controllers/authController";
import { authGuard } from "../middleware/auth";
import { asyncHandler } from "../lib/async";

const router = Router();

router.post("/register", asyncHandler(register));
router.post("/login", asyncHandler(login));
router.post("/otp/request", asyncHandler(requestOtp));
router.post("/otp/login", asyncHandler(otpLogin));
router.post("/google", asyncHandler(googleLogin));
router.post("/refresh", asyncHandler(refresh));
router.post("/2fa/init", authGuard, asyncHandler(init2FA));
router.post("/2fa/verify", authGuard, asyncHandler(confirm2FA));
router.post("/2fa/disable", authGuard, asyncHandler(turnOff2FA));

export default router;
