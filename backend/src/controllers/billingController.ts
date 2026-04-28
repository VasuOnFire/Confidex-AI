import { Request, Response } from "express";
import { createRazorpayOrder, createStripeCheckoutSession, verifyRazorpayPayment, verifyStripeWebhook } from "../services/payments";
import { unauthorized, badRequest } from "../lib/errors";
import { parseBody } from "../lib/validate";
import { planSchema, razorpayVerifySchema } from "../validators/schemas";

export const createStripeSession = async (req: Request, res: Response) => {
  const auth = req.auth;
  if (!auth) throw unauthorized();
  const { plan } = parseBody(planSchema, req.body);

  const session = await createStripeCheckoutSession(auth.userId, plan);
  res.json({ checkoutUrl: session.url, sessionId: session.id });
};

export const createRazorpay = async (req: Request, res: Response) => {
  const auth = req.auth;
  if (!auth) throw unauthorized();
  const { plan } = parseBody(planSchema, req.body);

  const order = await createRazorpayOrder(auth.userId, plan);
  res.json(order);
};

export const verifyRazorpay = async (req: Request, res: Response) => {
  const payload = parseBody(razorpayVerifySchema, req.body);
  const payment = await verifyRazorpayPayment(payload);
  res.json({ success: true, payment });
};

export const stripeWebhook = async (req: Request, res: Response) => {
  const sig = req.headers["stripe-signature"] as string;
  if (!sig) throw badRequest("Missing stripe-signature");

  await verifyStripeWebhook(req.body, sig);
  res.json({ received: true });
};
