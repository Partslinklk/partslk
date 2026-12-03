"use client";

import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StatusPage } from "@/components/StatusPage";

export default function StoreError({ error, retry }: { error: unknown; retry: () => void }) {
  const digest = error instanceof Error ? (error as Error & { digest?: string }).digest : undefined;
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <StatusPage
        title="Something went wrong"
        text={`We hit a problem loading this page. Please try again, and if it keeps happening contact us${digest ? ` and quote reference ${digest}` : ""}.`}
      >
        <button type="button" className="status-btn" onClick={() => retry()}>
          Try again
        </button>
        <Link className="status-btn is-ghost" href="/">
          Back to home
        </Link>
      </StatusPage>
      <Footer />
    </div>
  );
}
