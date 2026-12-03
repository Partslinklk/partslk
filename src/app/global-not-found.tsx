// Used for URLs that match no route at all (the app has separate store and admin root layouts, so there is no single layout to compose a 404 from).
import "./(store)/globals.css";
import "./(store)/pass-styles.css";
import type { Metadata } from "next";
import { Arimo } from "next/font/google";

const arimo = Arimo({ subsets: ["latin"], weight: ["400", "700"], display: "swap" });

export const metadata: Metadata = {
  title: "Page not found | Partslk",
  description: "The page you are looking for does not exist.",
};

/* Plain anchors on purpose: this page renders outside any layout, so a full page load is what we want. */
/* eslint-disable @next/next/no-html-link-for-pages */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={arimo.className}>
      <body>
        <main className="status-page">
          <span className="status-code">404</span>
          <h1>We couldn&apos;t find that page</h1>
          <p>The page may have moved or never existed.</p>
          <div className="status-actions">
            <a className="status-btn" href="/">
              Back to home
            </a>
            <a className="status-btn is-ghost" href="/products">
              Shop all products
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
