"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { api } from "@/lib/customer-context";
import { formatPrice } from "@/lib/format-price";

type Tracked = {
  id: string;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  paymentStatus: "unpaid" | "paid" | "failed" | "refunded";
  paymentMethod: string | null;
  createdAt: string;
  trackingNumber: string | null;
  items: { id: string; name: string; price: number; qty: number; image: string }[];
  shipping: { label: string; cost: number };
  subtotal: number;
  discount: number;
  total: number;
};

const STEPS = [
  { id: "pending", label: "Order placed" },
  { id: "processing", label: "Processing" },
  { id: "shipped", label: "Shipped" },
  { id: "delivered", label: "Delivered" },
] as const;

const PAYMENT_LABEL: Record<Tracked["paymentStatus"], string> = {
  unpaid: "Awaiting payment",
  paid: "Paid",
  failed: "Payment failed",
  refunded: "Refunded",
};

export function TrackOrderPage() {
  const [order, setOrder] = useState<Tracked | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    setOrder(null);
    try {
      setOrder(
        await api<Tracked>("/api/orders/track", {
          method: "POST",
          body: { orderId: String(d.get("orderId") ?? ""), email: String(d.get("email") ?? "") },
        }),
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not look up that order.");
    } finally {
      setBusy(false);
    }
  }

  const stepIndex = order ? STEPS.findIndex((s) => s.id === order.status) : -1;

  return (
    <>
      <section className="sr-titleband">
        <div className="wrap">
          <div className="sr-crumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span className="crumb-now">Track Order</span>
          </div>
          <div className="sr-resulthead">
            <h1>Track Your Order</h1>
          </div>
        </div>
      </section>

      <div className="wrap">
        <div className="trk">
          <p className="ct-form-sub">
            Enter your order number (from your confirmation email) and the email address you used at checkout. Have an account?{" "}
            <Link href="/my-account">See all your orders in My Account</Link>.
          </p>

          <form className="ct-form" onSubmit={submit}>
            <div className="pdp-reviewform-field">
              <label htmlFor="trk-order">Order number</label>
              <input id="trk-order" name="orderId" type="text" placeholder="e.g. PL-1001" required autoComplete="off" />
            </div>
            <div className="pdp-reviewform-field">
              <label htmlFor="trk-email">Email</label>
              <input id="trk-email" name="email" type="email" required autoComplete="email" />
            </div>
            {error && <p className="authm-error">{error}</p>}
            <button type="submit" className="pdp-reviewform-submit" disabled={busy}>
              {busy ? "Looking up…" : "Track order"}
            </button>
          </form>

          {order && (
            <section className="trk-result" aria-live="polite">
              <div className="trk-head">
                <h2>Order {order.id}</h2>
                <span>Placed {new Date(order.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span>
              </div>

              {order.status === "cancelled" ? (
                <p className="trk-cancelled">This order was cancelled. If you did not ask for this, please contact us.</p>
              ) : (
                <ol className="trk-steps">
                  {STEPS.map((s, i) => (
                    <li key={s.id} className={i < stepIndex ? "is-done" : i === stepIndex ? "is-current" : ""}>
                      <span className="trk-dot">{i < stepIndex ? "✓" : i + 1}</span>
                      <span>{s.label}</span>
                    </li>
                  ))}
                </ol>
              )}

              <p className="trk-meta">
                Payment: <strong>{order.paymentMethod === "cod" && order.paymentStatus === "unpaid" ? "Cash on delivery" : PAYMENT_LABEL[order.paymentStatus]}</strong>
                {order.trackingNumber ? (
                  <>
                    {" "}
                    · Tracking number: <strong>{order.trackingNumber}</strong>
                  </>
                ) : null}
              </p>

              <ul className="trk-items">
                {order.items.map((i) => (
                  <li key={i.id}>
                    <span>
                      {i.name} <em>× {i.qty}</em>
                    </span>
                    <strong>{formatPrice(i.price * i.qty)}</strong>
                  </li>
                ))}
              </ul>

              <dl className="trk-totals">
                <div>
                  <dt>Subtotal</dt>
                  <dd>{formatPrice(order.subtotal)}</dd>
                </div>
                {order.discount > 0 && (
                  <div>
                    <dt>Discount</dt>
                    <dd>-{formatPrice(order.discount)}</dd>
                  </div>
                )}
                <div>
                  <dt>Delivery ({order.shipping.label})</dt>
                  <dd>{formatPrice(order.shipping.cost)}</dd>
                </div>
                <div className="is-total">
                  <dt>Total</dt>
                  <dd>{formatPrice(order.total)}</dd>
                </div>
              </dl>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
