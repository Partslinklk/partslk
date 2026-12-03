import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { ContactPage } from "@/components/ContactPage";
import { Footer } from "@/components/Footer";
import { ScrollTop } from "@/components/ScrollTop";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Questions about a part, an order or a return? Get in touch with the Partslk team.",
  alternates: { canonical: "/contact-us" },
};

export default function Page() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <ContactPage />
      <Footer />
      <ScrollTop />
    </div>
  );
}
