import { Schema, model, Types } from "mongoose";

const paymentSchema = new Schema(
  {
    userId: { type: Types.ObjectId, ref: "User", required: true, index: true },
    provider: { type: String, enum: ["stripe", "razorpay"], required: true },
    orderId: { type: String, required: true },
    paymentId: { type: String },
    amount: { type: Number, required: true },
    currency: { type: String, default: "INR" },
    plan: { type: String, enum: ["starter", "pro", "premium"], required: true },
    status: { type: String, enum: ["created", "paid", "failed", "refunded"], default: "created" },
    metadata: { type: Schema.Types.Mixed }
  },
  { timestamps: true }
);

export const PaymentModel = model("Payment", paymentSchema);
