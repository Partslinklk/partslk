import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StatusPage } from "@/components/StatusPage";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <StatusPage
        code="404"
        title="We couldn't find that page"
        text="The page may have moved, or the product is no longer available. Try browsing our parts instead."
      >
        <Link className="status-btn" href="/">
          Back to home
        </Link>
        <Link className="status-btn is-ghost" href="/products">
          Shop all products
        </Link>
      </StatusPage>
      <Footer />
    </div>
  );
}
