import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { WishlistPage } from "@/components/WishlistPage";
import { Footer } from "@/components/Footer";
import { ScrollTop } from "@/components/ScrollTop";

export const metadata: Metadata = {
  title: "My Wishlist",
  robots: { index: false, follow: true },
};

export default function Page() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <WishlistPage />
      <Footer />
      <ScrollTop />
    </div>
  );
}
