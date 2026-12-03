import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { CategoriesPage } from "@/components/CategoriesPage";
import { Footer } from "@/components/Footer";
import { ScrollTop } from "@/components/ScrollTop";

export const metadata: Metadata = {
  title: "Shop by Category",
  description: "Browse car parts and accessories by category: brakes, engine, tyres, lighting and more.",
  alternates: { canonical: "/categories" },
};

export default function Page() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <CategoriesPage />
      <Footer />
      <ScrollTop />
    </div>
  );
}
