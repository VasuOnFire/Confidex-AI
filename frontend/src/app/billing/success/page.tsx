import Link from "next/link";

export default function BillingSuccessPage() {
  return (
    <main className="page-center">
      <div className="panel" style={{ padding: 24, textAlign: "center", maxWidth: 500 }}>
        <h1>Payment Successful</h1>
        <p className="muted">Your subscription and credits are being activated.</p>
        <Link href="/dashboard" className="primary">Return to dashboard</Link>
      </div>
    </main>
  );
}
