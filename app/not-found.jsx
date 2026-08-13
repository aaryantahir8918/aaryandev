import Link from "next/link";

export default function NotFound() {
  return (
    <main style={{ minHeight: "100svh", display: "grid", placeItems: "center", padding: "2rem" }}>
      <section style={{ textAlign: "center" }}>
        <p style={{ color: "var(--color-text-secondary)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
          404
        </p>
        <h1 style={{ fontSize: "var(--type-h1)", fontWeight: 300, marginTop: "0.5rem" }}>Page not found</h1>
        <p style={{ marginTop: "1rem", color: "var(--color-text-secondary)" }}>
          I couldn’t find that page.
        </p>
        <Link href="/" style={{ color: "var(--color-accent)", marginTop: "1.2rem", display: "inline-block" }}>
          Back home
        </Link>
      </section>
    </main>
  );
}
