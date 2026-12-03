import Link from "next/link";
import { OPENING_HOURS, SUPPORT_EMAIL } from "@/lib/site-info";

const PAY_METHODS = [
  { name: "Visa", logo: "/Visa_Inc._logo_(2021–present).svg" },
  { name: "Mastercard", logo: "/Mastercard_2019_logo.svg" },
];

const QUICK_LINKS = [
  { label: "Contact Us", href: "/contact-us" },
  { label: "About Us", href: "/about-us" },
  { label: "FAQs", href: "/faqs" },
  { label: "Shop All Products", href: "/products" },
  { label: "Categories", href: "/categories" },
];

const SERVICES_LINKS = [
  { label: "Return Policy", href: "/return-policy" },
  { label: "Shipping & Delivery", href: "/shipping-policy" },
  { label: "Terms Of Use", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Sitemap", href: "/sitemap.xml" },
];

const ACCOUNT_LINKS = [
  { label: "My Account", href: "/my-account" },
  { label: "Wishlist", href: "/wishlist" },
  { label: "Order Tracking", href: "/track-order" },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-cols">
        <div className="footer-col footer-about">
          <Link className="footer-logo" href="/" aria-label="Partslk home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="Partslk" />
          </Link>
          <h3>About Our Store</h3>
          <p>
            Welcome to Partslk, where we pride ourselves on providing genuine parts and
            dependable customer service. Our store is for drivers who value quality,
            fit, and reliability.
          </p>
        </div>

        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            {QUICK_LINKS.map((l) => (
              <li key={l.label}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h3>Services</h3>
          <ul>
            {SERVICES_LINKS.map((l) => (
              <li key={l.label}>
                {l.href.endsWith(".xml") ? <a href={l.href}>{l.label}</a> : <Link href={l.href}>{l.label}</Link>}
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h3>Your Account</h3>
          <ul>
            {ACCOUNT_LINKS.map((l) => (
              <li key={l.label}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col footer-contact">
          <h3>Contact Us</h3>
          <ul className="footer-contact-list">
            <li>
              <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.6}>
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m4 6.5 8 6 8-6" />
              </svg>
              <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.6}>
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3.2 2" />
              </svg>
              <span>Open: {OPENING_HOURS}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="wrap footer-bottom-inner">
          <p className="footer-copy">
            &copy; {new Date().getFullYear()} Partslk. All rights reserved.
          </p>

          <div className="footer-pay">
            {PAY_METHODS.map((method) => (
              <span key={method.name} className="footer-paychip" title={method.name}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={encodeURI(method.logo)} alt={method.name} />
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
