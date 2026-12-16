import Link from "next/link";
import Image from "next/image";
import { FiArrowLeft, FiCreditCard, FiMapPin, FiPackage } from "react-icons/fi";
import FrontendLayout from "@/components/layouts/FrontendLayout";
import BreadCrumb from "@/components/ui/BreadCrumb";
import Button from "@/components/ui/Button";
import { notFound } from "next/navigation";
import { getOrder } from "@/server-actions/order/getOrder";
import OrderStatusBadge from "@/components/ui/OrderStatusBadge";

/* const order = {
  id: "ORD-8FK2P9",
  createdAt: "July 27, 2026",
  status: "Pending",
  paymentMethod: "Cash on Delivery",
  paymentStatus: "Pending",
  subtotal: 199.97,
  shipping: 0,
  tax: 10,
  total: 209.97,
  address: {
    firstName: "John",
    lastName: "Doe",
    phone: "+234 801 234 5678",
    street: "15 Admiralty Way",
    city: "Lekki",
    state: "Lagos",
    country: "Nigeria",
  },
  items: [
    {
      id: "item-1",
      name: "Classic Denim Jacket",
      image: "/images/product2.png",
      size: "M",
      color: "Black",
      quantity: 1,
      price: 79.99,
    },
    {
      id: "item-2",
      name: "Premium Hoodie",
      image: "/images/product1.png",
      size: "L",
      color: "Brown",
      quantity: 2,
      price: 119.98,
    },
  ],
}; */

interface OrderProps {
  params: Promise<{
    orderId: string
  }>
}


const money = (n: number) => `$${n.toFixed(2)}`;

export default async function OrderPage({ params }: OrderProps) {
  const { orderId } = await params

  const order = await getOrder(orderId)

  if (!order){
	notFound();
  }

  return (
    <FrontendLayout>
      <section className="mx-auto max-w-6xl py-12">
        <BreadCrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Account", href: "/account" },
            { label: "Orders", href: "/account/orders" },
            { label: order.orderNumber},
          ]}
        />

        {/* header */}
        <div className="mt-8 flex flex-col gap-5 rounded-2xl border border-border p-6 md:flex-row md:items-center md:justify-between">
          <div>
            <Link href="/account/orders">
              <Button variant="outline" className="mb-5" leftIcon={<FiArrowLeft />}>
                Back to Orders
              </Button>
            </Link>

            <h2 className="text-3xl font-bold">{order.orderNumber}</h2>
            <p className="mt-2 text-muted-foreground text-sm">
  Placed on {order.createdAt.toLocaleDateString()}
</p>
          </div>

          <OrderStatusBadge status={order.status} />
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[2fr_1fr]">
          {/* left */}
          <div className="space-y-6">
            {/* ordered items */}
            <div className="rounded-2xl border border-border p-6">
              <div className="flex items-center gap-3">
                <FiPackage className="text-primary" />
                <h2 className="text-xl font-semibold">Ordered Items</h2>
              </div>

              <div className="mt-8 space-y-6">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-5 rounded-xl border border-border p-5 sm:flex-row"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={130}
                      height={160}
                      className="rounded-xl object-cover"
                    />

                    <div className="flex flex-1 justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-semibold">{item.name}</h3>
                        <div className="mt-3 flex flex-wrap gap-2 text-sm">
                          <span className="rounded-full bg-surface px-3 py-1">
                            Size: {item.size}
                          </span>
                          <span className="rounded-full bg-surface px-3 py-1">
                            Color: {item.color}
                          </span>
                          <span className="rounded-full bg-surface px-3 py-1">
                            Qty: {item.quantity}
                          </span>
                        </div>
                      </div>

                      <p className="font-semibold">{money(item.price)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* right */}
          <div className="space-y-6 lg:sticky lg:top-24 lg:h-fit">
            {/* summary */}
            <div className="rounded-2xl border border-border p-6">
              <h2 className="text-2xl font-bold">Order Summary</h2>

              <div className="mt-8 space-y-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{money(order.subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>{order.shipping === 0 ? "free" : money(order.shipping)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span>{money(order.tax)}</span>
                </div>

                <div className="flex justify-between border-t border-border pt-4 text-xl font-bold">
                  <span>Total</span>
                  <span>{money(order.total)}</span>
                </div>
              </div>
            </div>

            {/* shipping */}
            <div className="rounded-2xl border border-border p-6">
              <div className="flex items-center gap-3">
                <FiMapPin className="text-primary" />
                <h2 className="text-xl font-semibold">Shipping Address</h2>
              </div>

              <div className="text-muted-foreground mt-5 space-y-2">
                <p className="text-foreground font-medium">
                  {order.address.firstName} {order.address.lastName}
                </p>
                <p>{order.address.phone}</p>
                <p>{order.address.street}</p>
                <p>
                  {order.address.city}, {order.address.state}
                </p>
                <p>{order.address.country}</p>
              </div>
            </div>

            {/* payment */}
            <div className="rounded-2xl border border-border p-6">
              <div className="flex items-center gap-3">
                <FiCreditCard className="text-primary" />
                <h2 className="text-xl font-semibold">Payment</h2>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <p className="text-muted-foreground text-sm">Method</p>
                  <p className="font-semibold">{order.paymentMethod}</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-sm">Payment Status</p>
                  <span className="mt-1 inline-block rounded-full bg-yellow-100 px-3 py-1 text-sm font-medium text-yellow-700">
                    {order.paymentStatus}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </FrontendLayout>
  );
}