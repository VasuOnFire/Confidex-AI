"use client";

import { io, type Socket } from "socket.io-client";

const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL ?? "http://localhost:8080";

let socket: Socket | null = null;

export const getSocket = (userId: string) => {
  if (!socket) {
    socket = io(SOCKET_URL, {
      auth: { userId },
      transports: ["websocket"]
    });
  }
  return socket;
};

export const disconnectSocket = () => {
  socket?.disconnect();
  socket = null;
};
