import { Suspense } from "react";
import { notFound } from "next/navigation";
import FrontendLayout from "@/components/layouts/FrontendLayout";
import ProductPageComponent from "@/components/products/ProductPageComponent";
import ProductPageSkeleton from "@/components/loading/skeletons/ProductPageSkeleton";
import { getProduct } from "@/server-actions/product/[productId]/get-product";


interface ProductPageProps {
  params: Promise<{
    productId: string;
  }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { productId } = await params;

  return (
    <FrontendLayout>
      <Suspense fallback={<ProductPageSkeleton />}>
        <ProductContent productId={productId} />
      </Suspense>
    </FrontendLayout>
  );
}

async function ProductContent({ productId }: { productId: string }) {
  const product = await getProduct(productId);

  if (!product) {
    notFound();
  }

  return <ProductPageComponent product={product} />;
}
