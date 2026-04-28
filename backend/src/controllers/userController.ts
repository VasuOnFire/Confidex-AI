import bcrypt from "bcryptjs";
import { Request, Response } from "express";
import { UserModel } from "../models/User";
import { IdeaModel } from "../models/Idea";
import { ReportModel } from "../models/Report";
import { PaymentModel } from "../models/Payment";
import { UsageEventModel } from "../models/UsageEvent";
import { badRequest, notFound, unauthorized } from "../lib/errors";
import { parseBody } from "../lib/validate";
import { changePasswordSchema, profileUpdateSchema } from "../validators/schemas";

export const me = async (req: Request, res: Response) => {
  const auth = req.auth;
  if (!auth) throw unauthorized();

  const user = await UserModel.findById(auth.userId).select("-passwordHash -twoFactorSecret -otpCode");
  res.json(user);
};

export const updateProfile = async (req: Request, res: Response) => {
  const auth = req.auth;
  if (!auth) throw unauthorized();
  const body = parseBody(profileUpdateSchema, req.body);

  const user = await UserModel.findByIdAndUpdate(
    auth.userId,
    { name: body.name, preferredLanguage: body.preferredLanguage },
    { new: true }
  ).select("-passwordHash -twoFactorSecret -otpCode");

  res.json(user);
};

export const changePassword = async (req: Request, res: Response) => {
  const auth = req.auth;
  if (!auth) throw unauthorized();
  const { currentPassword, newPassword } = parseBody(changePasswordSchema, req.body);

  const user = await UserModel.findById(auth.userId);
  if (!user) throw notFound("User not found");

  const valid = await bcrypt.compare(currentPassword, user.passwordHash);
  if (!valid) throw badRequest("Current password is incorrect");

  user.passwordHash = await bcrypt.hash(newPassword, 12);
  await user.save();

  res.json({ success: true });
};

export const deleteAccount = async (req: Request, res: Response) => {
  const auth = req.auth;
  if (!auth) throw unauthorized();

  await Promise.all([
    IdeaModel.deleteMany({ userId: auth.userId }),
    ReportModel.deleteMany({ userId: auth.userId }),
    PaymentModel.deleteMany({ userId: auth.userId }),
    UsageEventModel.deleteMany({ userId: auth.userId }),
    UserModel.findByIdAndDelete(auth.userId)
  ]);

  res.json({ success: true });
};
