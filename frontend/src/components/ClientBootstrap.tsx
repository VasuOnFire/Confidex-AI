"use client";

import { useEffect } from "react";
import { useAppStore } from "@/lib/store";

const TOKEN_KEY = "confidex_token";

export function ClientBootstrap() {
  const { token, setToken } = useAppStore();

  useEffect(() => {
    const existing = window.localStorage.getItem(TOKEN_KEY);
    if (existing && !token) {
      setToken(existing);
    }
  }, [setToken, token]);

  useEffect(() => {
    if (token) {
      window.localStorage.setItem(TOKEN_KEY, token);
    } else {
      window.localStorage.removeItem(TOKEN_KEY);
    }
  }, [token]);

  return null;
}
