import { NextFunction, Request, Response } from "express";
import { forbidden } from "../lib/errors";

export const roleGuard = (role: "admin" | "user") => (req: Request, res: Response, next: NextFunction) => {
  if (!req.auth || req.auth.role !== role) {
    return next(forbidden());
  }
  return next();
};
