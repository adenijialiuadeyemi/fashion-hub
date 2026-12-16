"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { FaMoneyBillWave, FaStripe } from "react-icons/fa";
import FrontendLayout from "@/components/layouts/FrontendLayout";
import BreadCrumb from "@/components/ui/BreadCrumb";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { getProfile } from "@/server-actions/user/getProfile";
import { useRouter } from "next/navigation";
import { placeOrder } from "@/server-actions/order/placeOrder";
import { PaymentMethod } from "@/generated/prisma/enums";
import toast from "react-hot-toast";
import { useCartStore } from "@/store/cart-store";
import { createStripeCheckoutSession } from "@/server-actions/order/createStripeCheckoutSession";


interface CheckoutPageComponentProps {
  user: Awaited<ReturnType<typeof getProfile>>;
}

const money = (n: number) => `$${n.toFixed(2)}`;

/* ---------- validation ---------- */

const checkoutSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters."),
  lastName: z.string().min(2, "Last name must be at least 2 characters."),
  email: z.email("Please enter a valid email address."),
  phone: z.string().min(10, "Please enter a valid phone number."),
  state: z.string().min(2, "State is required."),
  city: z.string().min(2, "City is required."),
  street: z.string().min(5, "Street address is required."),
  country: z.string().min(3, "Country is required."),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

/* ---------- order data ---------- */

/* const orderItems = [
  {
    id: 1,
    name: "Classic Denim Jacket",
    image: "/images/product1.png",
    quantity: 1,
    price: 79.99,
  },
  {
    id: 2,
    name: "Premium Hoodie",
    image: "/images/product2.png",
    quantity: 2,
    price: 59.99,
  },
];

const subtotal = orderItems.reduce(
  (sum, item) => sum + item.price * item.quantity,
  0
);
const shipping = 0;
const tax = subtotal * 0.05;
const total = subtotal + shipping + tax; 

/* ---------- small pieces ---------- */

type PaymentOptionProps = {
  selected: boolean;
  onSelect: () => void;
  icon: React.ReactNode;
  title: string;
  description: string;
};

function PaymentOption({
  selected,
  onSelect,
  icon,
  title,
  description,
}: PaymentOptionProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`flex w-full items-center rounded-xl border p-5 text-left transition ${selected
          ? "border-primary bg-primary/5"
          : "border-border hover:border-primary"
        }`}
    >
      <div className="flex items-center gap-4">
        <div
          className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${selected ? "border-primary" : "border-border"
            }`}
        >
          {selected && <div className="h-2.5 w-2.5 rounded-full bg-primary" />}
        </div>

        {icon}

        <div>
          <p className="font-semibold">{title}</p>
          <p className="text-muted-foreground text-sm">{description}</p>
        </div>
      </div>
    </button>
  );
}

/* ---------- page ---------- */

export default function CheckoutPageComponent({ user }: CheckoutPageComponentProps) {
  const address = user?.addresses[0];

  const [paymentMethod, setPaymentMethod] = useState<"cod" | "stripe">("cod");

  const router = useRouter()

  const { clearCart, cartItems, subtotal } = useCartStore()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      firstName: address?.firstName || "",
      lastName: address?.lastName || "",
      email: user?.email || "",
      phone: user?.phone || "",
      state: address?.state || "",
      city: address?.city || "",
      street: address?.street || "",
      country: address?.country || "",
    },
  });

  const onSubmit = async (data: CheckoutFormValues) => {
    /* console.log({
      ...data,
      paymentMethod,
    }); */

    // pay with cash on delivery
    if (paymentMethod === "cod") {
      const result = await placeOrder({
        paymentMethod: PaymentMethod.CASH_ON_DELIVERY,

        shippingAddress: {
          firstName: data.firstName,
          lastName: data.lastName,
          phone: data.phone,
          street: data.street,
          city: data.city,
          state: data.state,
          country: data.country,
        },

        cartItems: cartItems.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          size: item.size,
          color: item.color,
        })),
      });

      if (!result.success) {
        return toast.error(result.message as string);
      }

      toast.success("Order placed successfully.");

      clearCart();

      router.push(`/account/orders/${result.orderNumber}`);
      return;
    }

    //continue to stripe
const result = await createStripeCheckoutSession({
  shippingAddress: {
    firstName: data.firstName,
    lastName: data.lastName,
    phone: data.phone,
    street: data.street,
    city: data.city,
    state: data.state,
    country: data.country,
  },

  cartItems: cartItems.map((item) => ({
    productId: item.productId,
    quantity: item.quantity,
    size: item.size,
    color: item.color,
  })),
})

if (!result.success) {
  return toast.error(result.message as string)
}

if (!result.url) {
  return toast.error("Unable to start Stripe checkout.")
}

router.push(result.url)

};

const shipping = 0;
const tax = subtotal() * 0.05;
const total = subtotal() + shipping + tax; 

  return (
    <FrontendLayout>
      <section className="mx-auto max-w-7xl py-12">
        {/* header */}
        <div className="mb-10">
          <BreadCrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Cart", href: "/cart" },
              { label: "Checkout" },
            ]}
          />
          <p className="text-muted-foreground mt-2">
            Complete your order securely.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid gap-10 lg:grid-cols-[2fr_1fr]"
        >
          {/* left */}
          <div className="space-y-8">
            {/* shipping address */}
            <div className="rounded-2xl border border-border p-6">
              <h2 className="text-xl font-semibold">Shipping Address</h2>

              <div className="mt-6 grid gap-5 md:grid-cols-2">
                <Input
                  label="First Name"
                  placeholder="John"
                  {...register("firstName")}
                  error={errors.firstName?.message}
                />
                <Input
                  label="Last Name"
                  placeholder="Doe"
                  {...register("lastName")}
                  error={errors.lastName?.message}
                />
                <Input
                  label="Email Address"
                  placeholder="john@gmail.com"
                  {...register("email")}
                  error={errors.email?.message}
                />
                <Input
                  label="Phone Number"
                  placeholder="+234..."
                  {...register("phone")}
                  error={errors.phone?.message}
                />
                <Input
                  label="State"
                  placeholder="California"
                  {...register("state")}
                  error={errors.state?.message}
                />
                <Input
                  label="City"
                  placeholder="Burbank"
                  {...register("city")}
                  error={errors.city?.message}
                />
                <Input
                  label="Country"
                  placeholder="USA"
                  {...register("country")}
                  error={errors.country?.message}
                />
                <div className="md:col-span-2">
                  <Input
                    label="Street Address"
                    placeholder="No 11 ....."
                    variant="textarea"
                    {...register("street")}
                    error={errors.street?.message}
                  />
                </div>
              </div>
            </div>

            {/* payment method */}
            <div className="rounded-2xl border border-border p-6">
              <h2 className="text-xl font-semibold">Payment Method</h2>

              <div className="mt-6 space-y-4">
                <PaymentOption
                  selected={paymentMethod === "cod"}
                  onSelect={() => setPaymentMethod("cod")}
                  icon={<FaMoneyBillWave className="text-green-600" size={24} />}
                  title="Cash on Delivery"
                  description="Pay when your order arrives."
                />
                <PaymentOption
                  selected={paymentMethod === "stripe"}
                  onSelect={() => setPaymentMethod("stripe")}
                  icon={<FaStripe className="text-indigo-600" size={30} />}
                  title="Pay with Stripe"
                  description="Visa, Mastercard and more."
                />
              </div>
            </div>
          </div>

          {/* right */}
          <div className="rounded-2xl border border-border p-6 lg:sticky lg:top-24 lg:h-fit">
            <h2 className="text-2xl font-bold">Order Summary</h2>

            <div className="mt-6 space-y-6">
              {cartItems.map((item) => (
                <div key={item.cartKey} className="flex gap-4">
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={70}
                    height={85}
                    className="rounded-lg object-cover"
                  />

                  <div className="flex flex-1 justify-between gap-4">
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-muted-foreground text-sm">
                        Qty: {item.quantity}
                      </p>
                    </div>

                    <p className="font-semibold">
                      {money(item.price * item.quantity)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{money(subtotal())}</span>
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
              disabled={isSubmitting}
              className="mt-8"
              onClick={() => router.push("/checkout")}
            >
              {isSubmitting
                ? "Processing..."
                : paymentMethod === "stripe"
                  ? "Continue to Stripe"
                  : "Place Order"}
            </Button>


            <Link
              href="/shop"
              className="mt-5 block text-center text-sm font-medium text-primary hover:underline"
            >
              Continue Shopping
            </Link>
          </div>
        </form>
      </section>
    </FrontendLayout>
  );
}