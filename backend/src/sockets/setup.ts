import { Server as HttpServer } from "http";
import { Server } from "socket.io";
import { env } from "../config/env";
import { socketHub } from "./hub";

export const setupSockets = (server: HttpServer) => {
  const io = new Server(server, {
    cors: {
      origin: env.FRONTEND_URL,
      credentials: true
    }
  });

  io.on("connection", (socket) => {
    const userId = socket.handshake.auth?.userId;
    if (userId) {
      socket.join(`user:${userId}`);
    }
  });

  socketHub.initialize(io);
};
