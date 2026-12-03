import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { SUPPORT_EMAIL } from "@/lib/site-info";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms that apply when you browse and buy from Partslk.",
  alternates: { canonical: "/terms" },
};

export default function Page() {
  return (
    <LegalPage
      title="Terms of Use"
      updated="December 2026"
      intro="By using the Partslk website or placing an order, you agree to these terms. Please read them together with our Privacy, Return and Shipping policies."
      sections={[
        {
          heading: "Using the site",
          body: (
            <p>
              You must give accurate information when you create an account or place an order, and keep your password private.
              You are responsible for activity under your account. Please do not misuse the site, attempt to break its
              security, or use it for anything unlawful.
            </p>
          ),
        },
        {
          heading: "Products and fitment",
          body: (
            <p>
              We try to describe and photograph every product accurately, but colours and packaging may differ slightly. It is
              your responsibility to check that a part suits your vehicle before you order. If you are unsure, contact us with
              your vehicle&apos;s make, model and year and we will help you check.
            </p>
          ),
        },
        {
          heading: "Prices and availability",
          body: (
            <p>
              All prices are in Sri Lankan Rupees (LKR). Prices and stock can change without notice. If a product is listed at
              a wrong price or goes out of stock after you order, we will contact you and you may cancel the order for a full
              refund.
            </p>
          ),
        },
        {
          heading: "Orders and payment",
          body: (
            <p>
              Placing an order is an offer to buy. We accept it when we confirm the order by email, and we may decline or cancel
              an order, for example if an item is unavailable or we suspect fraud. You can pay online by card or choose cash on
              delivery where it is offered at checkout.
            </p>
          ),
        },
        {
          heading: "Delivery and returns",
          body: (
            <p>
              Delivery is covered by our <Link href="/shipping-policy">Shipping &amp; Delivery Policy</Link>, and returns and
              refunds by our <Link href="/return-policy">Return Policy</Link>.
            </p>
          ),
        },
        {
          heading: "Warranty",
          body: (
            <p>
              Parts that carry a manufacturer&apos;s warranty are covered by that warranty. Warranty does not cover damage from
              incorrect installation, accidents, misuse or normal wear.
            </p>
          ),
        },
        {
          heading: "Reviews and messages",
          body: (
            <p>Reviews you post must be honest and lawful. We may remove reviews that are abusive, misleading or off-topic.</p>
          ),
        },
        {
          heading: "Liability",
          body: (
            <p>
              To the extent the law allows, our liability for any claim related to an order is limited to the price you paid for
              the product concerned. Nothing in these terms limits any rights you have under Sri Lankan consumer law.
            </p>
          ),
        },
        {
          heading: "Changes and governing law",
          body: (
            <p>
              We may update these terms from time to time; the date above shows the latest version. These terms are governed by
              the laws of Sri Lanka.
            </p>
          ),
        },
        {
          heading: "Contact us",
          body: (
            <p>
              Questions? Email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> or use our{" "}
              <Link href="/contact-us">contact form</Link>.
            </p>
          ),
        },
      ]}
    />
  );
}
