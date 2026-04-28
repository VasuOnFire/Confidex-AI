"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useAppStore } from "@/lib/store";

export function Protected({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { token, setUser } = useAppStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const run = async () => {
      if (!token) {
        router.replace("/auth");
        return;
      }

      try {
        const me = await api.me(token);
        setUser(me);
      } catch {
        router.replace("/auth");
      } finally {
        setLoading(false);
      }
    };

    void run();
  }, [router, setUser, token]);

  if (loading) {
    return <div className="page-center">Loading secure workspace...</div>;
  }

  return <>{children}</>;
}
