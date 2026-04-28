import { Request, Response } from "express";
import {
  disableTwoFactor,
  loginWithEmail,
  loginWithOtp,
  registerWithEmail,
  generateLoginOtp,
  initializeTwoFactor,
  verifyTwoFactor
} from "../services/auth";
import { verifyRefreshToken, signAccessToken } from "../utils/jwt";
import { parseBody } from "../lib/validate";
import { emailSchema, loginSchema, otpLoginSchema, refreshSchema, registerSchema, twoFactorVerifySchema } from "../validators/schemas";
import { env } from "../config/env";
import { unauthorized } from "../lib/errors";

export const register = async (req: Request, res: Response) => {
  const { name, email, password } = parseBody(registerSchema, req.body);
  const user = await registerWithEmail(name, email, password);
  res.status(201).json({ userId: user._id, email: user.email });
};

export const login = async (req: Request, res: Response) => {
  const { email, password, twoFactorToken } = parseBody(loginSchema, req.body);
  const tokens = await loginWithEmail(email, password, twoFactorToken);
  res.json(tokens);
};

export const requestOtp = async (req: Request, res: Response) => {
  const { email } = parseBody(emailSchema, req.body);
  const otp = await generateLoginOtp(email);
  res.json({ success: true, ...(env.NODE_ENV !== "production" ? { devOtp: otp?.code } : {}) });
};

export const otpLogin = async (req: Request, res: Response) => {
  const { email, otp } = parseBody(otpLoginSchema, req.body);
  const tokens = await loginWithOtp(email, otp);
  res.json(tokens);
};

export const googleLogin = async (_req: Request, res: Response) => {
  res.status(501).json({
    message: "Google OAuth callback wiring is environment-specific. Endpoint reserved and ready for Passport/Google strategy integration."
  });
};

export const refresh = async (req: Request, res: Response) => {
  const { refreshToken } = parseBody(refreshSchema, req.body);
  const payload = verifyRefreshToken(refreshToken);
  const accessToken = signAccessToken(payload);
  res.json({ accessToken });
};

export const init2FA = async (req: Request, res: Response) => {
  const auth = req.auth;
  if (!auth) throw unauthorized();

  const setup = await initializeTwoFactor(auth.userId);
  res.json(setup);
};

export const confirm2FA = async (req: Request, res: Response) => {
  const auth = req.auth;
  if (!auth) throw unauthorized();

  const { token } = parseBody(twoFactorVerifySchema, req.body);
  await verifyTwoFactor(auth.userId, token);
  res.json({ success: true });
};

export const turnOff2FA = async (req: Request, res: Response) => {
  const auth = req.auth;
  if (!auth) throw unauthorized();

  const { token } = parseBody(twoFactorVerifySchema, req.body);
  await disableTwoFactor(auth.userId, token);
  res.json({ success: true });
};
