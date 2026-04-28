import Link from "next/link";

export default function BillingCancelledPage() {
  return (
    <main className="page-center">
      <div className="panel" style={{ padding: 24, textAlign: "center", maxWidth: 500 }}>
        <h1>Payment Cancelled</h1>
        <p className="muted">No worries. You can retry from pricing anytime.</p>
        <Link href="/pricing" className="ghost">Back to pricing</Link>
      </div>
    </main>
  );
}
