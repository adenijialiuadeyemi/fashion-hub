// src/components/home/LatestCollections.tsx
import { Suspense } from "react";
import ProductCard from "@/components/products/ProductCard";
import SectionHeader from "@/components/common/SectionHeader";
import { getLatestProducts } from "@/server-actions/product/getLatestProducts";
import ProductCardSkeleton from "../loading/skeletons/ProductCardSkeleton";

export const dynamic = "force-dynamic"

export default function LatestCollections() {
  return (
    <section>
      <SectionHeader
        title="Latest Collections"
        subTitle="New Arrivals added weekly."
      />

      <Suspense fallback={<ProductCardSkeleton number={5} />}>
        <LatestCollectionsContent />
      </Suspense>
    </section>
  );
}

async function LatestCollectionsContent() {
  const products = await getLatestProducts();

  return (
    <div className="my-10">
      <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={{
              id: product.id,
              name: product.name,
              image: product.images[0]?.imageUrl ?? "",
              price: product.price,
            }}
          />
        ))}
      </div>
    </div>
  );
}