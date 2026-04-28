import { Server } from "socket.io";

class SocketHub {
  private io: Server | null = null;

  initialize(io: Server) {
    this.io = io;
  }

  emitToUser(userId: string, event: string, payload: unknown) {
    this.io?.to(`user:${userId}`).emit(event, payload);
  }
}

export const socketHub = new SocketHub();
