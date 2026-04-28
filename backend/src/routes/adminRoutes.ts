import { Router } from "express";
import { dashboardStats, listUsers, markRefund } from "../controllers/adminController";
import { authGuard } from "../middleware/auth";
import { roleGuard } from "../middleware/role";
import { asyncHandler } from "../lib/async";

const router = Router();

router.use(authGuard, roleGuard("admin"));
router.get("/stats", asyncHandler(dashboardStats));
router.get("/users", asyncHandler(listUsers));
router.patch("/payments/:paymentId/refund", asyncHandler(markRefund));

export default router;
