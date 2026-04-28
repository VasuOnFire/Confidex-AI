import Stripe from "stripe";
import Razorpay from "razorpay";
import crypto from "crypto";
import { env } from "../config/env";
import { PaymentModel } from "../models/Payment";
import { addCreditsForPlan } from "./credits";
import { badRequest, notFound } from "../lib/errors";

const stripe = new Stripe(env.STRIPE_SECRET_KEY);
const razorpay = new Razorpay({ key_id: env.RAZORPAY_KEY_ID, key_secret: env.RAZORPAY_KEY_SECRET });

const PLAN_PRICING = {
  starter: 9900,
  pro: 29900,
  premium: 79900
} as const;

export type PaidPlan = keyof typeof PLAN_PRICING;

export const createStripeCheckoutSession = async (userId: string, plan: PaidPlan) => {
  const amount = PLAN_PRICING[plan];
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [
      {
        price_data: {
          currency: "inr",
          product_data: { name: `Confidex ${plan}` },
          unit_amount: amount
        },
        quantity: 1
      }
    ],
    success_url: `${env.FRONTEND_URL}/billing/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${env.FRONTEND_URL}/billing/cancelled`,
    metadata: { userId, plan }
  });

  await PaymentModel.create({
    userId,
    provider: "stripe",
    orderId: session.id,
    amount,
    plan,
    status: "created"
  });

  return session;
};

export const createRazorpayOrder = async (userId: string, plan: PaidPlan) => {
  const amount = PLAN_PRICING[plan];
  const order = await razorpay.orders.create({ amount, currency: "INR", receipt: `confidex_${Date.now()}` });

  await PaymentModel.create({
    userId,
    provider: "razorpay",
    orderId: order.id,
    amount,
    plan,
    status: "created"
  });

  return order;
};

export const verifyRazorpayPayment = async (payload: {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}) => {
  const signature = crypto
    .createHmac("sha256", env.RAZORPAY_KEY_SECRET)
    .update(`${payload.razorpay_order_id}|${payload.razorpay_payment_id}`)
    .digest("hex");

  if (signature !== payload.razorpay_signature) {
    throw badRequest("Invalid Razorpay signature");
  }

  const payment = await PaymentModel.findOne({ orderId: payload.razorpay_order_id, provider: "razorpay" });
  if (!payment) throw notFound("Payment order not found");

  if (payment.status === "paid") {
    return payment;
  }

  payment.status = "paid";
  payment.paymentId = payload.razorpay_payment_id;
  await payment.save();

  await addCreditsForPlan(String(payment.userId), payment.plan as PaidPlan);
  return payment;
};

export const verifyStripeWebhook = async (rawBody: Buffer, signature: string) => {
  const event = stripe.webhooks.constructEvent(rawBody, signature, env.STRIPE_WEBHOOK_SECRET);

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const payment = await PaymentModel.findOne({ orderId: session.id, provider: "stripe" });
    if (payment) {
      payment.status = "paid";
      payment.paymentId = session.payment_intent as string;
      await payment.save();
      await addCreditsForPlan(String(payment.userId), payment.plan as PaidPlan);
    }
  }

  return event;
};
