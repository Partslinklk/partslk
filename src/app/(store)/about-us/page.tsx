import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { AboutPage } from "@/components/AboutPage";
import { AboutGallery } from "@/components/AboutGallery";
import { AboutVision } from "@/components/AboutVision";
import { AboutStats } from "@/components/AboutStats";
import { AboutCta } from "@/components/AboutCta";
import { Footer } from "@/components/Footer";
import { ScrollTop } from "@/components/ScrollTop";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Partslk: genuine car parts from trusted brands, fair prices and helpful support in Sri Lanka.",
  alternates: { canonical: "/about-us" },
};

export default function Page() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <AboutPage />
      <AboutGallery />
      <AboutVision />
      <AboutStats />
      <AboutCta />
      <Footer />
      <ScrollTop />
    </div>
  );
}
