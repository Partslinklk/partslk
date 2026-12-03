import { afterAll, beforeEach, describe, expect, it } from "vitest";
import { placeOrder } from "@/server/checkout";
import { checkoutInput, closeDb, seedStore } from "./helpers";

const { POST: track } = await import("@/app/api/orders/track/route");

beforeEach(seedStore);
afterAll(closeDb);

const lookup = (body: unknown, ip = "9.9.9.9") =>
  track(new Request("http://localhost/api/orders/track", {
    method: "POST",
    headers: { "content-type": "application/json", "x-forwarded-for": ip },
    body: JSON.stringify(body),
  }));

describe("POST /api/orders/track", () => {
  it("returns the order when the number and email match (case and spacing don't matter)", async () => {
    const placed = await placeOrder(checkoutInput([{ id: "alpha", qty: 2 }]), null);
    const res = await lookup({ orderId: ` ${placed.id.toLowerCase()} `, email: "BUYER@example.com" });
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ id: placed.id, status: "pending", total: 110, items: [{ id: "alpha", qty: 2 }] });
  });

  it("answers a wrong email and an unknown order number identically, and leaks no personal details", async () => {
    const placed = await placeOrder(checkoutInput([{ id: "alpha", qty: 1 }]), null);
    const wrongEmail = await lookup({ orderId: placed.id, email: "someone@else.com" });
    const unknown = await lookup({ orderId: "PL-9999", email: "buyer@example.com" });
    expect(wrongEmail.status).toBe(404);
    expect(unknown.status).toBe(404);
    expect(await wrongEmail.json()).toEqual(await unknown.json());

    const ok = JSON.stringify(await (await lookup({ orderId: placed.id, email: "buyer@example.com" })).json());
    expect(ok).not.toContain("1 Test Street");
    expect(ok).not.toContain("0400000000");
  });

  it("limits lookups per IP", async () => {
    for (let i = 0; i < 15; i++) await lookup({ orderId: "PL-0", email: "a@b.co" }, "7.7.7.7");
    expect((await lookup({ orderId: "PL-0", email: "a@b.co" }, "7.7.7.7")).status).toBe(429);
  });
});
