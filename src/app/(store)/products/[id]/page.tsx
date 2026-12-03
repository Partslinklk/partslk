import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { ProductDetail } from "@/components/ProductDetail";
import { Footer } from "@/components/Footer";
import { ScrollTop } from "@/components/ScrollTop";
import { JsonLd } from "@/components/JsonLd";
import { readCollection } from "@/lib/db";
import { SITE_NAME, SITE_URL } from "@/lib/site-info";
import type { ShopProduct } from "@/lib/products-catalog";

async function findProduct(id: string) {
  const products = await readCollection<ShopProduct>("products");
  return products.find((p) => p.id === id && p.published !== false);
}

export async function generateMetadata(props: PageProps<"/products/[id]">): Promise<Metadata> {
  const { id } = await props.params;
  const product = await findProduct(id);
  if (!product) return {};
  const image = product.image ? new URL(product.image, SITE_URL).toString() : undefined;
  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: `/products/${encodeURIComponent(product.id)}` },
    openGraph: {
      type: "website",
      title: product.name,
      description: product.description,
      url: `/products/${encodeURIComponent(product.id)}`,
      ...(image ? { images: [{ url: image, alt: product.name }] } : {}),
    },
  };
}

export default async function Page(props: PageProps<"/products/[id]">) {
  const { id } = await props.params;
  const product = await findProduct(id);
  if (!product) notFound();

  const images = (product.images?.length ? product.images : [product.image]).filter(Boolean).map((src) => new URL(src, SITE_URL).toString());
  const inStock = product.stock === undefined || product.stock > 0;
  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    sku: product.id,
    ...(images.length ? { image: images } : {}),
    ...(product.brand ? { brand: { "@type": "Brand", name: product.brand } } : {}),
    ...(product.reviewCount > 0 ? { aggregateRating: { "@type": "AggregateRating", ratingValue: product.rating, reviewCount: product.reviewCount } } : {}),
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}/products/${encodeURIComponent(product.id)}`,
      priceCurrency: "LKR",
      price: product.price,
      availability: inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      seller: { "@type": "Organization", name: SITE_NAME },
    },
  };

  return (
    <div className="min-h-screen bg-white">
      <JsonLd data={jsonLd} />
      <Navbar />
      <ProductDetail product={product} />
      <Footer />
      <ScrollTop />
    </div>
  );
}
