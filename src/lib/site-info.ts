/** Public facts about the store, shared by the footer, contact page, policies and page metadata. Safe for client components. */
export const SITE_NAME = "Partslk";
export const SITE_TAGLINE = "Genuine auto parts, delivered in Sri Lanka";
export const SITE_DESCRIPTION =
  "Shop genuine car parts online in Sri Lanka: brakes, engine oil, tyres, lighting and more from trusted brands. Secure checkout, cash on delivery and fast support.";
export const SUPPORT_EMAIL = "support@partslinkstore.lk";
export const OPENING_HOURS = "10:00AM – 6:00PM";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
