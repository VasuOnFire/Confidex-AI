import { Router } from "express";
import { changePassword, deleteAccount, me, updateProfile } from "../controllers/userController";
import { authGuard } from "../middleware/auth";
import { asyncHandler } from "../lib/async";

const router = Router();

router.use(authGuard);
router.get("/me", asyncHandler(me));
router.patch("/profile", asyncHandler(updateProfile));
router.post("/password", asyncHandler(changePassword));
router.delete("/account", asyncHandler(deleteAccount));

export default router;
