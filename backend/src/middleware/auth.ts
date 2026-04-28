import { NextFunction, Request, Response } from "express";
import { verifyAccessToken } from "../utils/jwt";
import { unauthorized } from "../lib/errors";

export const authGuard = (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.replace("Bearer ", "");
  if (!token) {
    return next(unauthorized());
  }

  try {
    req.auth = verifyAccessToken(token);
    return next();
  } catch {
    return next(unauthorized("Invalid token"));
  }
};
