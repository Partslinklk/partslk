import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { TrackOrderPage } from "@/components/TrackOrderPage";
import { Footer } from "@/components/Footer";
import { ScrollTop } from "@/components/ScrollTop";

export const metadata: Metadata = {
  title: "Track Your Order",
  description: "Check the status of your Partslk order with your order number and email.",
  alternates: { canonical: "/track-order" },
};

export default function Page() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <TrackOrderPage />
      <Footer />
      <ScrollTop />
    </div>
  );
}
