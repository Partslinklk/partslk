import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { SUPPORT_EMAIL } from "@/lib/site-info";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Partslk collects, uses and protects your personal information.",
  alternates: { canonical: "/privacy-policy" },
};

export default function Page() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="December 2026"
      intro="Partslk (“we”, “us”) respects your privacy. This policy explains what personal information we collect when you use our website, why we collect it, and the choices you have."
      sections={[
        {
          heading: "Information we collect",
          body: (
            <>
              <p>We collect only what we need to run the store:</p>
              <ul>
                <li>Account details: your name, email address, phone number and password (stored securely, never in plain text).</li>
                <li>Order details: the items you buy, delivery address, order notes and payment status.</li>
                <li>Messages you send us through the contact form and your newsletter sign-up, if you subscribe.</li>
                <li>Reviews you choose to post, and the items you save to your wishlist.</li>
                <li>Basic technical data such as your IP address, used for security and to prevent abuse.</li>
              </ul>
            </>
          ),
        },
        {
          heading: "How we use it",
          body: (
            <ul>
              <li>To process and deliver your orders, and to send order confirmations and updates.</li>
              <li>To answer your questions and provide customer support.</li>
              <li>To keep your account and our website secure, and to prevent fraud and spam.</li>
              <li>To send you offers and news only if you subscribed. You can unsubscribe at any time using the link in every email.</li>
              <li>To meet our legal and accounting obligations.</li>
            </ul>
          ),
        },
        {
          heading: "Payments",
          body: (
            <p>
              Card payments are handled by our payment partner (PayHere). Your card number and security code are entered on
              the payment provider&apos;s secure form and are never stored on our servers. If you choose cash on delivery, no
              payment details are collected online.
            </p>
          ),
        },
        {
          heading: "Who we share it with",
          body: (
            <p>
              We do not sell your personal information. We share it only with service providers who help us run the store, such
              as hosting and database, email delivery, payment processing and delivery partners, and only as much as they need
              to do their job. We may also disclose information when the law requires it.
            </p>
          ),
        },
        {
          heading: "Cookies and local storage",
          body: (
            <p>
              We use essential cookies to keep you signed in and to protect the site, and your browser&apos;s local storage to
              remember your cart and wishlist. We do not use advertising cookies.
            </p>
          ),
        },
        {
          heading: "How long we keep it",
          body: (
            <p>
              We keep order records for as long as needed for accounting, warranty and legal reasons. Other information is kept
              while your account is active or until you ask us to delete it.
            </p>
          ),
        },
        {
          heading: "Your rights",
          body: (
            <p>
              You can ask to see, correct or delete the personal information we hold about you, or withdraw your consent to
              marketing emails. Signed-in customers can update their details from <Link href="/my-account">My Account</Link>.
              For anything else, email us at <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
            </p>
          ),
        },
        {
          heading: "Changes to this policy",
          body: <p>We may update this policy from time to time. The date at the top shows when it was last changed.</p>,
        },
        {
          heading: "Contact us",
          body: (
            <p>
              Questions about this policy? Email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> or use our{" "}
              <Link href="/contact-us">contact form</Link>.
            </p>
          ),
        },
      ]}
    />
  );
}
