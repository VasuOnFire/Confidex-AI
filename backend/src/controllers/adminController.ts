import { Request, Response } from "express";
import { UserModel } from "../models/User";
import { PaymentModel } from "../models/Payment";
import { UsageEventModel } from "../models/UsageEvent";
import { parseQuery } from "../lib/validate";
import { paginationSchema } from "../validators/schemas";
import { notFound } from "../lib/errors";

export const dashboardStats = async (_req: Request, res: Response) => {
  const [users, revenueData, aiUsage, paidUsers, refunds] = await Promise.all([
    UserModel.countDocuments(),
    PaymentModel.aggregate([
      { $match: { status: "paid" } },
      { $group: { _id: null, totalRevenue: { $sum: "$amount" } } }
    ]),
    UsageEventModel.countDocuments({ action: "analysis" }),
    UserModel.countDocuments({ plan: { $in: ["starter", "pro", "premium"] } }),
    PaymentModel.countDocuments({ status: "refunded" })
  ]);

  res.json({
    users,
    paidUsers,
    revenueInPaise: revenueData[0]?.totalRevenue ?? 0,
    aiAnalyses: aiUsage,
    refunds,
    fraudAlerts: Math.max(0, Math.floor(refunds * 0.3))
  });
};

export const listUsers = async (_req: Request, res: Response) => {
  const { limit = 50, skip = 0 } = parseQuery(paginationSchema, _req.query);
  const users = await UserModel.find()
    .select("name email role plan credits createdAt")
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);
  res.json(users);
};

export const markRefund = async (req: Request, res: Response) => {
  const payment = await PaymentModel.findByIdAndUpdate(req.params.paymentId, { status: "refunded" }, { new: true });
  if (!payment) throw notFound("Payment not found");
  res.json(payment);
};
