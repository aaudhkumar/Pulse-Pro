import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import { useAuthStore } from "../features/auth/store/useAuthStore";
import { logger } from "../lib/logger.js";

export const useSocket = () => {
  const token = useAuthStore((state) => state.token);
  const socketRef = useRef(null);
  const [socketClient, setSocketClient] = useState(null);

  useEffect(() => {
    
    const prev = socketRef.current;
    if (prev) {
      prev.removeAllListeners();
      prev.disconnect();
      socketRef.current = null;
    }

    if (!token) {
      setSocketClient(null);
      return;
    }

    const socket = io(import.meta.env.VITE_WS_URL, {
      auth: { token },
      transports: ["websocket"],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    socketRef.current = socket;
    setSocketClient(socket);

    socket.on("connect", () => {
      logger.log("[WS] Connected", socket.id);
    });

    socket.on("connect_error", (err) => {
      logger.error("[WS] Connection failed:", err?.message ?? err);
    });

    return () => {
      socket.removeAllListeners();
      socket.disconnect();
      if (socketRef.current === socket) {
        socketRef.current = null;
      }
    };
  }, [token]);

  return { socket: socketClient };
};