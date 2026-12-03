import { z } from "zod";
import { readOrder } from "@/lib/db";
import { clientIp, isThrottled, recordFailure } from "@/server/admin";
import { query } from "@/server/db";
import { handle, HttpError, json, parseBody } from "@/server/http";

const schema = z.object({
  orderId: z.string().trim().min(1, "Please enter your order number.").max(40),
  email: z.email("Please enter the email address used for the order.").trim().max(200),
});

/**
 * Public order tracking for guests: { orderId, email } -> status. Both must match, and a wrong order number and a wrong
 * email give the same answer, so order numbers can't be probed. Every attempt counts toward the per-IP limit.
 */
export const POST = handle(async (request: Request) => {
  const { orderId, email } = await parseBody(request, schema);

  const key = `track:${clientIp(request)}`;
  if (await isThrottled(key, 15)) throw new HttpError(429, "Too many lookups. Please try again in a few minutes.");
  await recordFailure(key);

  const notFound = new HttpError(404, "We couldn't find an order with that number and email.");
  const found = (await query<{ id: string; payment_status: string }>(
    "select id, payment_status from orders where upper(id) = upper($1)", [orderId],
  )).rows[0];
  if (!found) throw notFound;

  const order = await readOrder(found.id);
  if (!order || order.customer.email.trim().toLowerCase() !== email.toLowerCase()) throw notFound;
  // A card / PayHere order that was never paid is not a placed order yet.
  if (["card", "payhere"].includes(order.paymentMethod ?? "") && found.payment_status === "unpaid" && order.status === "pending") throw notFound;

  return json({
    id: order.id,
    status: order.status,
    paymentStatus: found.payment_status,
    paymentMethod: order.paymentMethod ?? null,
    createdAt: order.createdAt,
    trackingNumber: order.trackingNumber ?? null,
    items: order.items.map((i) => ({ id: i.id, name: i.name, price: i.price, qty: i.qty, image: i.image })),
    shipping: order.shipping,
    subtotal: order.subtotal,
    discount: order.discount ?? 0,
    total: order.total,
  });
});
