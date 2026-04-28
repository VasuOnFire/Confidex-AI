import { Router } from "express";
import { generateBusinessPlan, generatePitchDeck, mentorChat, whatIfSimulation } from "../controllers/toolsController";
import { authGuard } from "../middleware/auth";
import { asyncHandler } from "../lib/async";

const router = Router();

router.use(authGuard);
router.post("/simulate", asyncHandler(whatIfSimulation));
router.post("/pitch", asyncHandler(generatePitchDeck));
router.post("/business-plan", asyncHandler(generateBusinessPlan));
router.post("/mentor-chat", asyncHandler(mentorChat));

export default router;
