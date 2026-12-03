import { Navbar } from "@/components/Navbar";
import { PromoHero } from "@/components/PromoHero";
import { BrandStrip } from "@/components/BrandStrip";
import { ServiceStrip } from "@/components/ServiceStrip";
import { ShopByCategories } from "@/components/ShopByCategories";
import { DealOfWeek } from "@/components/DealOfWeek";
import { Testimonials } from "@/components/Testimonials";
import { PopularProducts } from "@/components/PopularProducts";
import { Footer } from "@/components/Footer";
import { ScrollTop } from "@/components/ScrollTop";
import { ScrollReveal } from "@/components/ScrollReveal";
import { NewsletterPopup } from "@/components/NewsletterPopup";
import { JsonLd } from "@/components/JsonLd";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site-info";
export default function Home() {
  return (
    <div className="min-h-screen overflow-x-clip bg-white">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "Organization", name: SITE_NAME, url: SITE_URL, logo: `${SITE_URL}/logo.png`, description: SITE_DESCRIPTION },
            {
              "@type": "WebSite",
              name: SITE_NAME,
              url: SITE_URL,
              potentialAction: { "@type": "SearchAction", target: `${SITE_URL}/products?q={search_term_string}`, "query-input": "required name=search_term_string" },
            },
          ],
        }}
      />
      <Navbar />
      <PromoHero />
      <ServiceStrip />
      <ShopByCategories />
      <DealOfWeek />
      <BrandStrip />
      <Testimonials />
      <PopularProducts />
      <Footer />
      <ScrollTop />
      <NewsletterPopup />
      <ScrollReveal />
    </div>
  );
}
