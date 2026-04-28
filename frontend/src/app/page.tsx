"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { LaunchScene } from "@/components/LaunchScene";
import { useAppStore } from "@/lib/store";

export default function HomePage() {
  const router = useRouter();
  const { token } = useAppStore();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      router.replace(token ? "/dashboard" : "/onboarding");
    }, 1800);

    return () => window.clearTimeout(timer);
  }, [router, token]);

  return (
    <div className="launch-wrap">
      <LaunchScene />
    </div>
  );
}
