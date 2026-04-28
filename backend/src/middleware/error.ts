import { NextFunction, Request, Response } from "express";
import { logger } from "../utils/logger";
import { AppError } from "../lib/errors";

export const notFound = (_req: Request, res: Response) => {
  res.status(404).json({ message: "Route not found" });
};

export const errorHandler = (err: Error, _req: Request, res: Response, _next: NextFunction) => {
  const statusCode = err instanceof AppError ? err.statusCode : 500;
  const exposeMessage = err instanceof AppError ? err.expose : false;

  logger.error(err.message, err.stack);
  res.status(statusCode).json({ message: exposeMessage ? err.message : "Internal server error" });
};
