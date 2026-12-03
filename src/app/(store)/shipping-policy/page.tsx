import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { SUPPORT_EMAIL } from "@/lib/site-info";

export const metadata: Metadata = {
  title: "Shipping & Delivery",
  description: "Where Partslk delivers, delivery charges, timing and how to track your order.",
  alternates: { canonical: "/shipping-policy" },
};

export default function Page() {
  return (
    <LegalPage
      title="Shipping & Delivery"
      updated="December 2026"
      intro="This page explains how we deliver your order, what it costs and what to do if something goes wrong."
      sections={[
        {
          heading: "Where we deliver",
          body: <p>We deliver within Sri Lanka. Enter your address at checkout to see the delivery options available to you.</p>,
        },
        {
          heading: "Delivery charges",
          body: (
            <p>
              Delivery options and their charges are shown at checkout, before you pay. Some orders may qualify for free
              delivery when the order total passes the amount shown at checkout.
            </p>
          ),
        },
        {
          heading: "Processing and delivery time",
          body: (
            <p>
              We prepare your order after we confirm it (for online payments, once the payment succeeds). Delivery time depends
              on the part, its availability and your location. We will contact you by email or phone if there is any delay.
            </p>
          ),
        },
        {
          heading: "Tracking your order",
          body: (
            <p>
              You will get an email when your order ships, with tracking details where the courier provides them. You can also
              check your order status any time from <Link href="/track-order">Track Order</Link> (order number and email) or, if you have an account, from <Link href="/my-account">My Account</Link>.
            </p>
          ),
        },
        {
          heading: "Cash on delivery",
          body: <p>Where cash on delivery is offered, please have the exact amount ready when the courier arrives.</p>,
        },
        {
          heading: "Receiving your order",
          body: (
            <p>
              Please check the parcel when it arrives. If it is damaged or something is missing, tell us within 48 hours of
              delivery at <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> with your order number and photos, and we will
              put it right. Also see our <Link href="/return-policy">Return Policy</Link>.
            </p>
          ),
        },
      ]}
    />
  );
}
