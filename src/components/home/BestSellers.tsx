import React from 'react'
import SectionHeader from '../common/SectionHeader'
import { dummyBestSellers } from '@/constants/dummyProducts'
import ProductCard from '../products/ProductCard'

const BestSellers = () => {
  return (
    <section>
         <SectionHeader
           title="Best Sellers"
           subTitle="Discover our most-loved piece, carefully selected by thousands ofhappy customers. Timeless styles designed to elevate your wardrobe."
         />
   
         <div className="my-10">
           <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
             {dummyBestSellers.map((product) => (
               <ProductCard  key={product.id} product={product} />
             ))}
           </div>
         </div>
       </section>
  )
}

export default BestSellers