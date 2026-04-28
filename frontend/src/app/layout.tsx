import type { Metadata } from "next";
import "./globals.css";
import { ClientBootstrap } from "@/components/ClientBootstrap";

export const metadata: Metadata = {
  title: "Confidex AI",
  description: "Confidential multi-agent startup evaluation SaaS"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ClientBootstrap />
        {children}
      </body>
    </html>
  );
}
