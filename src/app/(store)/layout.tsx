import type { Metadata } from "next";
import { Geist, Geist_Mono, Arimo, Barlow, Orbitron } from "next/font/google";
import "./globals.css";
import "./pass-styles.css";
import { UIProvider } from "@/components/UIProvider";
import { CustomerProvider } from "@/lib/customer-context";
import { WishlistProvider } from "@/lib/wishlist-context";
import { StoreDataProvider } from "@/lib/store-context";
import { getStoreData } from "@/lib/store-data";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site-info";

// Content is edited from /admin, so always render with the latest saved data.
export const dynamic = "force-dynamic";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const arimo = Arimo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arimo",
  display: "swap",
});

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

// Eurostile Bold isn't on Google Fonts; Orbitron is the closest squared, technical match.
const heading = Orbitron({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME} | ${SITE_TAGLINE}`, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_LK",
    title: `${SITE_NAME} | ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: `${SITE_NAME} | ${SITE_TAGLINE}`, description: SITE_DESCRIPTION },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const data = await getStoreData();
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${arimo.variable} ${barlow.variable} ${heading.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <StoreDataProvider data={data}>
          <UIProvider>
            <CustomerProvider>
              <WishlistProvider>{children}</WishlistProvider>
            </CustomerProvider>
          </UIProvider>
        </StoreDataProvider>
      </body>
    </html>
  );
}
