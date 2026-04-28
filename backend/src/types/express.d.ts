import { Types } from "mongoose";

declare global {
  namespace Express {
    interface Request {
      auth?: {
        userId: string;
        email: string;
        role: "user" | "admin";
        twoFactorEnabled: boolean;
      };
    }
  }
}

export type ObjectId = Types.ObjectId;
