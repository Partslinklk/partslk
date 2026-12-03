"use client";

// Last-resort error screen: replaces the root layout, so it carries its own <html>/<body> and plain inline styles.
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "Arial, Helvetica, sans-serif", color: "#1A1A1A" }}>
        <title>Something went wrong | Partslk</title>
        <main style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, padding: "96px 16px", textAlign: "center" }}>
          <h1 style={{ fontSize: 28, margin: 0 }}>Something went wrong</h1>
          <p style={{ maxWidth: 440, color: "#767676", lineHeight: 1.6, margin: 0 }}>
            Sorry, the site hit an unexpected problem. Please try again in a moment.
          </p>
          <button
            type="button"
            onClick={() => retry()}
            style={{ marginTop: 12, padding: "12px 26px", borderRadius: 999, border: 0, background: "#1C86BC", color: "#fff", fontWeight: 700, fontSize: 14, cursor: "pointer" }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
