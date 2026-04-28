import { Router } from "express";
import express from "express";
import authRoutes from "./authRoutes";
import userRoutes from "./userRoutes";
import ideaRoutes from "./ideaRoutes";
import toolRoutes from "./toolRoutes";
import billingRoutes from "./billingRoutes";
import adminRoutes from "./adminRoutes";
import { stripeWebhook } from "../controllers/billingController";
import { asyncHandler } from "../lib/async";

const router = Router();

router.get("/health", (_req, res) => res.json({ ok: true, service: "confidex-api" }));
router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/ideas", ideaRoutes);
router.use("/tools", toolRoutes);
router.use("/billing", billingRoutes);
router.use("/admin", adminRoutes);

export const mountWebhookRoute = (app: import("express").Express) => {
  app.post("/webhooks/stripe", express.raw({ type: "application/json" }), asyncHandler(stripeWebhook));
};

export default router;
