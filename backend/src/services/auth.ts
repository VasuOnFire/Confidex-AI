import bcrypt from "bcryptjs";
import { authenticator } from "otplib";
import { UserModel } from "../models/User";
import { signAccessToken, signRefreshToken } from "../utils/jwt";
import { conflict, notFound, unauthorized } from "../lib/errors";

const OTP_TTL_MS = 5 * 60 * 1000;

export const registerWithEmail = async (name: string, email: string, password: string) => {
  const existing = await UserModel.findOne({ email });
  if (existing) {
    throw conflict("Email already in use");
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await UserModel.create({ name, email, passwordHash, isEmailVerified: true });
  return user;
};

export const loginWithEmail = async (email: string, password: string, otpToken?: string) => {
  const user = await UserModel.findOne({ email });
  if (!user) {
    throw unauthorized("Invalid credentials");
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    throw unauthorized("Invalid credentials");
  }

  if (user.twoFactorEnabled) {
    if (!otpToken || !user.twoFactorSecret || !authenticator.verify({ token: otpToken, secret: user.twoFactorSecret })) {
      throw unauthorized("2FA token required or invalid");
    }
  }

  return issueTokens(user);
};

export const issueTokens = (user: { _id: unknown; email: string; role: "user" | "admin"; twoFactorEnabled: boolean }) => {
  const payload = {
    userId: String(user._id),
    email: user.email,
    role: user.role,
    twoFactorEnabled: user.twoFactorEnabled
  };

  return {
    accessToken: signAccessToken(payload),
    refreshToken: signRefreshToken(payload)
  };
};

export const generateLoginOtp = async (email: string) => {
  const user = await UserModel.findOne({ email });
  if (!user) {
    return;
  }

  const code = String(Math.floor(100000 + Math.random() * 900000));
  user.otpCode = await bcrypt.hash(code, 10);
  user.otpExpiresAt = new Date(Date.now() + OTP_TTL_MS);
  await user.save();

  return { code };
};

export const loginWithOtp = async (email: string, otp: string) => {
  const user = await UserModel.findOne({ email });
  if (!user || !user.otpCode || !user.otpExpiresAt) {
    throw unauthorized("Invalid OTP");
  }

  if (user.otpExpiresAt.getTime() < Date.now() || !(await bcrypt.compare(otp, user.otpCode))) {
    throw unauthorized("Invalid OTP");
  }

  user.otpCode = undefined;
  user.otpExpiresAt = undefined;
  await user.save();

  return issueTokens(user);
};

export const initializeTwoFactor = async (userId: string) => {
  const user = await UserModel.findById(userId);
  if (!user) throw notFound("User not found");

  const secret = authenticator.generateSecret();
  user.twoFactorSecret = secret;
  await user.save();

  const otpauth = authenticator.keyuri(user.email, "Confidex AI", secret);
  return { secret, otpauth };
};

export const verifyTwoFactor = async (userId: string, token: string) => {
  const user = await UserModel.findById(userId);
  if (!user || !user.twoFactorSecret) throw notFound("2FA not initialized");

  const ok = authenticator.verify({ token, secret: user.twoFactorSecret });
  if (!ok) throw unauthorized("Invalid 2FA code");

  user.twoFactorEnabled = true;
  await user.save();
};

export const disableTwoFactor = async (userId: string, token: string) => {
  const user = await UserModel.findById(userId);
  if (!user || !user.twoFactorSecret || !user.twoFactorEnabled) throw notFound("2FA is not enabled");

  const ok = authenticator.verify({ token, secret: user.twoFactorSecret });
  if (!ok) throw unauthorized("Invalid 2FA code");

  user.twoFactorSecret = undefined;
  user.twoFactorEnabled = false;
  await user.save();
};
