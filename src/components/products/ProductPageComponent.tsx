"use client";

import { useState } from "react";
import Image from "next/image";
import { IoBagAddOutline } from "react-icons/io5";
import BreadCrumb from "../ui/BreadCrumb";
import Button from "../ui/Button";
import { getProduct } from "@/server-actions/product/[productId]/get-product";
import { useCartStore } from "@/store/cart-store";
import toast from "react-hot-toast";


const images = [
  "/images/gallery1.png",
  "/images/gallery2.png",
  "/images/gallery3.png",
  "/images/gallery4.png",
];

const sizes = ["S", "M", "L", "XL"];

const colors = [
  { name: "Charcoal", value: "#2b2f3a" },
  { name: "Brown", value: "#8b5a2b" },
  { name: "Cream", value: "#f5f1e8" },
];

interface ProductPageComponentProps {
  product: Awaited<ReturnType<typeof getProduct>>;
}


export default function ProductPageComponent({ product,
}: ProductPageComponentProps) {
  const [selectedImage, setSelectedImage] = useState(
    product?.images[0]?.imageUrl ?? ""
  );
  const [selectedSize, setSelectedSize] = useState(
    product?.sizes[0]?.size ?? ""
  );
  const [selectedColor, setSelectedColor] = useState(
    product?.colors[0] ?? null
  );

  const isOutOfStock = (product?.stock ?? 0) === 0;

  const { addToCart } = useCartStore()

  const handleAddToCart = () => {

    if ((product?.stock ?? 0) < 0) {
      return toast.error("This product is out of stock.");
    }

    if (!product || !selectedColor || !selectedImage || !selectedSize) {
      return toast.error("Please select a size and color.");
    }

    const cartKey = `${product.id}-${selectedSize}-${selectedColor.id}`;

    addToCart({
      cartKey,
      productId: product.id,
      name: product.name,
      image: product.images[0].imageUrl ?? "",
      price: product.price,
      quantity: 1,
      size: selectedSize,
      color: selectedColor.name,
    });

    toast.success(`${product.name} added to cart`);
  }



  return (
    <section className="py-12">
      <BreadCrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Shop", href: "/shop" },
          { label: product?.name ?? "" },
        ]}
      />

      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
        {/* images */}
        <div className="flex flex-col-reverse gap-4 md:flex-row">
          {/* gallery images */}
          <div className="flex gap-3 overflow-x-auto md:flex-col md:overflow-y-auto">
            {product?.images.map((image) => (
              <button
                key={image.id}
                type="button"
                onClick={() => setSelectedImage(image.imageUrl)}
                className={`shrink-0 overflow-hidden rounded-xl border-2 transition ${selectedImage === image.imageUrl
                  ? "border-primary"
                  : "border-transparent"
                  }`}
              >
                <Image
                  src={image.imageUrl}
                  alt="product"
                  width={90}
                  height={110}
                  className="h-24 w-20 object-cover md:h-28 md:w-24"
                />
              </button>
            ))}
          </div>

          {/* main image */}
          <div className="relative flex-1 overflow-hidden rounded-2xl bg-surface">
            <Image
              src={selectedImage}
              alt={product?.name ?? "product"}
              width={600}
              height={700}
              className="w-full object-cover"
            />
          </div>
        </div>

        {/* product details */}
        <div className="lg:sticky lg:top-24 lg:h-fit">
          <h2 className="text-3xl font-bold sm:text-4xl">{product?.name}</h2>

          <p className="mt-6 text-2xl font-bold sm:text-3xl">
            ${Number(product?.price ?? 0).toFixed(2)}
          </p>

          <p
            className={`mt-2 font-medium ${isOutOfStock ? "text-red-600" : "text-green-600"
              }`}
          >
            {isOutOfStock
              ? "Out of Stock"
              : `In Stock (${product?.stock} available)`}
          </p>

          <p className="mt-6 leading-8 text-muted-foreground">
            {product?.description}
          </p>

          {/* sizes */}
          <div className="mt-8">
            <p className="mb-3 font-semibold">Select Size</p>

            <div className="flex flex-wrap gap-3">
              {product?.sizes.map((size) => (
                <button
                  key={size.id}
                  type="button"
                  onClick={() => setSelectedSize(size.size)}
                  className={`flex h-11 w-11 items-center justify-center rounded-xl border transition ${selectedSize === size.size
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border hover:border-primary"
                    }`}
                >
                  {size.size}
                </button>
              ))}
            </div>
          </div>

          {/* colors */}
          <div className="mt-8">
            <p className="mb-3 font-semibold">Select Color</p>

            <div className="flex flex-wrap gap-3">
              {product?.colors.map((color) => (
                <button
                  key={color.id}
                  type="button"
                  onClick={() => setSelectedColor(color)}
                  className={`flex items-center gap-2 rounded-xl border px-4 py-2 text-sm transition ${selectedColor?.id === color.id
                    ? "border-primary"
                    : "border-border hover:border-primary"
                    }`}
                >
                  <span
                    className="h-5 w-5 rounded-full border border-border"
                    style={{ backgroundColor: color.value }}
                  />
                  {color.name}
                </button>
              ))}
            </div>
          </div>

          {/* selected values */}
          <div className="mt-6 rounded-xl bg-surface p-4">
            <p className="text-sm">
              <span className="font-semibold">Selected Size:</span>{" "}
              {selectedSize}
            </p>
            <p className="mt-2 text-sm">
              <span className="font-semibold">Selected Color:</span>{" "}
              {selectedColor?.name}
            </p>
          </div>

          {/* buttons */}
          <div className="mt-8">
            <Button
              className="w-full sm:w-[50%]"
              leftIcon={<IoBagAddOutline />}
              disabled={isOutOfStock}
              onClick={handleAddToCart}
            >
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}