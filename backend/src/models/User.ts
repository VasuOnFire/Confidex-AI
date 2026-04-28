import { Schema, model } from "mongoose";

const userSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    credits: { type: Number, default: 20 },
    plan: { type: String, enum: ["free", "starter", "pro", "premium"], default: "free" },
    otpCode: { type: String },
    otpExpiresAt: { type: Date },
    twoFactorSecret: { type: String },
    twoFactorEnabled: { type: Boolean, default: false },
    isEmailVerified: { type: Boolean, default: false },
    preferredLanguage: { type: String, enum: ["en", "hi", "te"], default: "en" }
  },
  { timestamps: true }
);

export const UserModel = model("User", userSchema);
