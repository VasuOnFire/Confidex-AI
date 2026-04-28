import http from "http";
import { createApp } from "./app";
import { env } from "./config/env";
import { connectMongo, redisClient } from "./config/db";
import { logger } from "./utils/logger";
import { setupSockets } from "./sockets/setup";
import { startAutoDeleteWorker } from "./jobs/autoDelete";

const bootstrap = async () => {
  await connectMongo();
  await redisClient.ping();

  const app = createApp();
  const server = http.createServer(app);

  setupSockets(server);
  startAutoDeleteWorker();

  server.listen(env.PORT, () => {
    logger.info(`Confidex API running on :${env.PORT}`);
  });
};

bootstrap().catch((err) => {
  logger.error("Failed to boot server", err);
  process.exit(1);
});
