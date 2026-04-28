import { Router } from "express";
import { createIdea, getIdeaReport, listIdeas } from "../controllers/ideaController";
import { authGuard } from "../middleware/auth";
import { asyncHandler } from "../lib/async";

const router = Router();

router.use(authGuard);
router.post("/", asyncHandler(createIdea));
router.get("/", asyncHandler(listIdeas));
router.get("/:ideaId/report", asyncHandler(getIdeaReport));

export default router;
