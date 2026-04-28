import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page-center">
      <div className="panel" style={{ padding: 24, textAlign: "center" }}>
        <h1>404</h1>
        <p className="muted">Page not found.</p>
        <Link href="/dashboard" className="ghost">Go to dashboard</Link>
      </div>
    </main>
  );
}
