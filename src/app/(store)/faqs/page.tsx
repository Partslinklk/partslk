import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { FaqPage } from "@/components/FaqPage";
import { Footer } from "@/components/Footer";
import { ScrollTop } from "@/components/ScrollTop";

export const metadata: Metadata = {
  title: "FAQs",
  description: "Answers to common questions about ordering, payment, delivery, returns and warranty at Partslk.",
  alternates: { canonical: "/faqs" },
};

export default function Page() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <FaqPage />
      <Footer />
      <ScrollTop />
    </div>
  );
}
