import React, { Suspense } from 'react'
import SectionHeader from '../common/SectionHeader'
import ProductCard from '../products/ProductCard'
import { getBestSellerProducts } from '@/server-actions/product/getBestSellerProducts'
import ProductCardSkeleton from '../loading/skeletons/ProductCardSkeleton'


const BestSellers = () => {
  return (
    <section>
         <SectionHeader
           title="Best Sellers"
           subTitle="Discover our most-loved piece, carefully selected by thousands ofhappy customers. Timeless styles designed to elevate your wardrobe."
         />
   
           <Suspense fallback={<ProductCardSkeleton number={5} />}>
        <BestSellersContent />
      </Suspense>

       </section>
  )
}

export default BestSellers

async function BestSellersContent() {
  const products = await getBestSellerProducts();

  return (
    <div className="my-10">
      <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard
            product={{
              id: product.id,
              name: product.name,
              image: product.images[0].imageUrl,
              price: product.price,
            }}
            key={product.id}
          />
        ))}
      </div>
    </div>
  );
}

