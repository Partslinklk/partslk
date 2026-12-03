"use client";

import Link from "next/link";
import { ProductCard } from "./ProductCard";
import { useStoreData } from "@/lib/store-context";
import { useWishlist } from "@/lib/wishlist-context";

/** Saved products. Works for guests (kept in the browser) and signed-in customers (kept in their account). */
export function WishlistPage() {
  const { products } = useStoreData();
  const { ids } = useWishlist();
  const saved = ids.map((id) => products.find((p) => p.id === id)).filter((p): p is NonNullable<typeof p> => !!p);

  return (
    <>
      <section className="sr-titleband">
        <div className="wrap">
          <div className="sr-crumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span className="crumb-now">Wishlist</span>
          </div>
          <div className="sr-resulthead">
            <h1>My Wishlist</h1>
          </div>
        </div>
      </section>

      <div className="wrap" style={{ paddingBottom: 56 }}>
        {saved.length ? (
          <div className="sr-grid">
            {saved.map((p) => (
              <ProductCard product={p} key={p.id} />
            ))}
          </div>
        ) : (
          <div className="status-page">
            <h1>Your wishlist is empty</h1>
            <p>Tap the heart on any product to save it here for later.</p>
            <div className="status-actions">
              <Link className="status-btn" href="/products">
                Browse products
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
