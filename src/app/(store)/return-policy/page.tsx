import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { SUPPORT_EMAIL } from "@/lib/site-info";

export const metadata: Metadata = {
  title: "Return Policy",
  description: "How to return a Partslk order, what we accept back and how refunds work.",
  alternates: { canonical: "/return-policy" },
};

export default function Page() {
  return (
    <LegalPage
      title="Return Policy"
      updated="December 2026"
      intro="We want you to be happy with every part you buy. If something is not right, this page explains how returns, exchanges and refunds work."
      sections={[
        {
          heading: "Returns window",
          body: (
            <p>
              Unused parts in their original, undamaged packaging can be returned within 30 days of delivery for a refund or
              exchange.
            </p>
          ),
        },
        {
          heading: "What we cannot take back",
          body: (
            <ul>
              <li>Parts that have been installed, used or damaged after delivery.</li>
              <li>Parts without their original packaging, or with missing components.</li>
              <li>Electrical parts and special-order items. These are covered by the manufacturer&apos;s warranty instead.</li>
            </ul>
          ),
        },
        {
          heading: "Wrong, damaged or faulty items",
          body: (
            <p>
              If you receive the wrong part, or a part that is damaged or faulty, contact us as soon as you can with your order
              number and a photo. We will arrange a replacement or refund and cover the return delivery.
            </p>
          ),
        },
        {
          heading: "How to return an item",
          body: (
            <ol>
              <li>
                Email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> or use the{" "}
                <Link href="/contact-us">contact form</Link> with your order number and the reason for the return.
              </li>
              <li>We will confirm whether the item can be returned and tell you where to send it.</li>
              <li>Pack the part securely in its original packaging and send it back as instructed.</li>
            </ol>
          ),
        },
        {
          heading: "Refunds",
          body: (
            <p>
              Once we receive and check the returned item, we will refund you to your original payment method, or arrange
              another way to refund if you paid cash on delivery. We will let you know by email when the refund is on its way.
              Original delivery charges are refundable only when the return is because of our error.
            </p>
          ),
        },
        {
          heading: "Cancelling an order",
          body: (
            <p>
              You can ask us to cancel an order that has not shipped yet. Contact us as soon as possible with your order number.
            </p>
          ),
        },
      ]}
    />
  );
}
