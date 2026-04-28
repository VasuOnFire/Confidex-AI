"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BrainCircuit, CreditCard, Gauge, LogOut, Settings, Shield } from "lucide-react";
import clsx from "clsx";
import { useAppStore } from "@/lib/store";
import { disconnectSocket } from "@/lib/socket";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: Gauge },
  { href: "/ideas/new", label: "Submit Idea", icon: BrainCircuit },
  { href: "/pricing", label: "Pricing", icon: CreditCard },
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/admin", label: "Admin", icon: Shield }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAppStore();

  const canSeeAdmin = user?.role === "admin";

  return (
    <div className="app-layout">
      <aside className="app-sidebar panel">
        <h2>Confidex AI</h2>
        <p className="muted">Confidential startup intelligence</p>

        <nav>
          {navItems
            .filter((item) => canSeeAdmin || item.href !== "/admin")
            .map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href} className={clsx("nav-link", pathname === item.href && "active")}>
                  <Icon size={16} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
        </nav>

        <button
          className="ghost danger"
          onClick={() => {
            disconnectSocket();
            logout();
            router.push("/auth");
          }}
        >
          <LogOut size={16} />
          Log out
        </button>
      </aside>

      <main className="app-main">{children}</main>
    </div>
  );
}
