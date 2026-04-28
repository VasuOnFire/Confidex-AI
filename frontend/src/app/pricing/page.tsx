"use client";

import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { Protected } from "@/components/Protected";
import { api } from "@/lib/api";
import { PLAN_DETAILS } from "@/lib/plans";
import type { Plan } from "@/lib/types";
import { useAppStore } from "@/lib/store";

const paidPlans: Plan[] = ["starter", "pro", "premium"];

export default function PricingPage() {
  const { token, user } = useAppStore();
  const [status, setStatus] = useState("");

  const startStripe = async (plan: "starter" | "pro" | "premium") => {
    if (!token) return;
    setStatus(`Creating Stripe session for ${plan}...`);
    try {
      const session = await api.stripeCheckout(token, plan);
      setStatus(`Stripe session ready. Redirecting...`);
      window.location.href = session.checkoutUrl;
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Unable to start Stripe checkout");
    }
  };

  const startRazorpay = async (plan: "starter" | "pro" | "premium") => {
    if (!token) return;
    setStatus(`Creating Razorpay order for ${plan}...`);
    try {
      const order = await api.razorpayOrder(token, plan);
      setStatus(`Razorpay order ${order.id} created. Complete payment in client checkout integration.`);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Unable to start Razorpay flow");
    }
  };

  return (
    <Protected>
      <AppShell>
        <main className="page">
          <h1>Subscription Plans</h1>
          <p className="muted">Credits + monetization stack with Stripe and Razorpay.</p>

          <div className="pricing-grid" style={{ marginTop: 18 }}>
            {(Object.keys(PLAN_DETAILS) as Plan[]).map((plan) => {
              const details = PLAN_DETAILS[plan];
              const isCurrent = user?.plan === plan;

              return (
                <article key={plan} className="panel pricing-card">
                  <h2>{details.name}</h2>
                  <p style={{ fontSize: "1.35rem", fontWeight: 700 }}>{details.price}</p>
                  <p>{details.credits}</p>
                  <p className="muted">{details.description}</p>

                  {plan === "free" ? (
                    <button className="ghost" disabled>Always available</button>
                  ) : (
                    <div style={{ display: "grid", gap: 8, marginTop: 8 }}>
                      <button className="primary" onClick={() => startStripe(plan)} disabled={isCurrent}>Pay with Stripe</button>
                      <button className="ghost" onClick={() => startRazorpay(plan)} disabled={isCurrent}>Pay with Razorpay</button>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          <p className="muted" style={{ marginTop: 14 }}>{status}</p>
        </main>
      </AppShell>
    </Protected>
  );
}
