import { Router } from "express";
import { createRazorpay, createStripeSession, verifyRazorpay } from "../controllers/billingController";
import { authGuard } from "../middleware/auth";
import { asyncHandler } from "../lib/async";

const router = Router();

router.use(authGuard);
router.post("/stripe/checkout", asyncHandler(createStripeSession));
router.post("/razorpay/order", asyncHandler(createRazorpay));
router.post("/razorpay/verify", asyncHandler(verifyRazorpay));

export default router;
