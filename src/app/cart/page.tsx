"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";
import FrontendLayout from "@/components/layouts/FrontendLayout";
import BreadCrumb from "@/components/ui/BreadCrumb";
import Button from "@/components/ui/Button";

const initialCartItems = [
  {
    id: 1,
    name: "Classic Denim Jacket",
    image: "/images/product1.png",
    price: 79.99,
    quantity: 1,
    size: "M",
    color: "Charcoal",
  },
  {
    id: 2,
    name: "Premium Hoodie",
    image: "/images/product2.png",
    price: 59.99,
    quantity: 2,
    size: "L",
    color: "Brown",
  },
];

const money = (n: number) => `$${n.toFixed(2)}`;

export default function CartPage() {
  const router = useRouter();
  const [cartItems, setCartItems] = useState(initialCartItems);

  const updateQuantity = (id: number, change: number) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + change) }
          : item
      )
    );
  };

  const removeItem = (id: number) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shipping = 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <FrontendLayout>
      <section className="mx-auto max-w-6xl py-12">
        {/* header */}
        <div>
          <BreadCrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Cart" },
            ]}
          />
          <p className="text-muted-foreground mt-2">
            {cartItems.length} Item{cartItems.length !== 1 && "s"} in your cart
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[2fr_1fr]">
          {/* left */}
          <div className="space-y-6">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-5 rounded-2xl border border-border p-5 transition hover:shadow-sm sm:flex-row"
              >
                {/* product image */}
                <div className="relative h-44 w-full overflow-hidden rounded-xl sm:w-36">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(min-width: 640px) 144px, calc(100vw - 4.5rem)"
                    className="object-cover"
                  />
                </div>

                {/* details */}
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <h2 className="text-xl font-semibold">{item.name}</h2>

                    <div className="mt-3 flex flex-wrap gap-2 text-sm">
                      <span className="rounded-full bg-surface px-3 py-1">
                        Size: {item.size}
                      </span>
                      <span className="rounded-full bg-surface px-3 py-1">
                        Color: {item.color}
                      </span>
                    </div>

                    <p className="mt-5 text-2xl font-bold">
                      {money(item.price)}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    {/* quantity */}
                    <div className="flex items-center rounded-lg border border-border">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-3 transition hover:bg-surface"
                        aria-label="Decrease quantity"
                      >
                        <FiMinus />
                      </button>
                      <span className="min-w-12 text-center font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-3 transition hover:bg-surface"
                        aria-label="Increase quantity"
                      >
                        <FiPlus />
                      </button>
                    </div>

                    {/* remove */}
                    <button
                      onClick={() => removeItem(item.id)}
                      className="flex items-center gap-2 text-destructive transition hover:opacity-80"
                    >
                      <FiTrash2 />
                      <span className="text-sm font-medium">Remove</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* right */}
          <div className="rounded-2xl border border-border p-6 lg:h-fit">
            <h2 className="text-2xl font-bold">Order Summary</h2>

            <div className="mt-8 space-y-4">
              <div className="flex justify-between">
                <span>Items</span>
                <span>{totalItems}</span>
              </div>
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{money(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>{shipping === 0 ? "free" : money(shipping)}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax</span>
                <span>{money(tax)}</span>
              </div>

              <div className="flex justify-between border-t border-border pt-4 text-xl font-bold">
                <span>Total</span>
                <span>{money(total)}</span>
              </div>
            </div>

            <Button
              fullWidth
              className="mt-8"
              onClick={() => router.push("/checkout")}
            >
              Proceed to Checkout
            </Button>

            <Link
              href="/shop"
              className="mt-5 block text-center text-sm font-medium text-primary hover:underline"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </section>
    </FrontendLayout>
  );
}