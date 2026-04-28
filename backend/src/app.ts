import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import routes, { mountWebhookRoute } from "./routes";
import { env } from "./config/env";
import { globalRateLimit } from "./middleware/rateLimit";
import { errorHandler, notFound } from "./middleware/error";

export const createApp = () => {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: env.FRONTEND_URL,
      credentials: true
    })
  );

  mountWebhookRoute(app);

  app.use(globalRateLimit);
  app.use(morgan("dev"));
  app.use(express.json({ limit: "2mb" }));
  app.use(cookieParser());

  app.use("/api", routes);
  app.use(notFound);
  app.use(errorHandler);

  return app;
};
