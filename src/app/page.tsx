import { getAllProducts } from "@/api/services/route"
import ProductCard from "./_components/productCard/ProductCard"
import Swiper from "./_components/mySwiper/Swiper";
import Image1 from "../assests/Images/banner-4.jpeg";
import Image2 from "../assests/Images/blog-img-1.jpeg";
import Image3 from "../assests/Images/blog-img-2.jpeg";
import { lazy, Suspense } from "react";
import { PulseLoader } from "react-spinners";
const LazyCategories= lazy(()=>import("./_components/category/Categories"))

export default async function page() {
 const getProducts = await getAllProducts()
 
  return (
    
    <div>

      <Swiper  imageList={[Image1.src,Image2.src,Image3.src]}/>
      <Suspense fallback={
        <div className="flex w-full py-20 justify-center items-center">
          <PulseLoader />
        </div>
      }>
        <LazyCategories/>
      </Suspense>
      <div className="container mx-auto pt-10">
      <h2 className="text-3xl font-bold">Featured Products</h2>
      <div className="grid md:grid-cols-4 gap-3 md:p-10 md:gap-8 lg:grid-cols-5">
        {getProducts?.map(product=> <ProductCard  product={product} key={product.id}/> )}
      </div>
    </div>
    </div>
  )
}
