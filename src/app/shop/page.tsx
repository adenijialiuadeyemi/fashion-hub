import FrontendLayout from "@/components/layouts/FrontendLayout";
import FilterOptions from "@/components/shop/FilterOptions";
import ProductCard from "@/components/products/ProductCard";
import { dummyShopProducts } from "@/constants/dummyProducts";
import { Suspense } from "react";
import ProductCardSkeleton from "@/components/loading/skeletons/ProductCardSkeleton";
import ShopProducts from "@/components/shop/ShopProducts";
import SortOptions from "@/components/shop/SortOptions";


interface ShopPageProps {
  searchParams: Promise<{
    category?: string;
    productType?: string;
    sort?: "low-high" | "high-low" | "newest" | "oldest";
  }>;
}

export default async function ShopPage({searchParams}:ShopPageProps) {
  const params = await searchParams;
  return (
    <FrontendLayout>
      <div className="flex flex-col gap-5 my-10 sm:flex-row">
        <FilterOptions />

        <div className="flex-1">
          <SortOptions />
          <Suspense fallback={ <ProductCardSkeleton number={8} shop /> }>
            <ShopProducts searchParams={params} />
          </Suspense>
        </div>
      </div>
    </FrontendLayout>
  );
}