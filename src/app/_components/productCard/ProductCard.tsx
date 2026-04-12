import { CiStar } from "react-icons/ci";
import { productCardProps } from './productCard.type'
import { FaRegEye } from "react-icons/fa6";
import Link from "next/link";
import ButtonCart from "./ButtonCart/ButtonCart";
export default function ProductCard({product}:productCardProps) {
  return (
    <div className="border relative rounded-lg px-3 pb-5 hover:-translate-y-2 hover:shadow-2xl duration-400" >
        <Link href={`/productDetails/${product.id}`} className="absolute right-2  shadow text-gray-500 hover:text-green-600 cursor-pointer pt-3 rounded-full">
            < FaRegEye/>
        </Link >
          <img src={product.imageCover} alt={product.title} />
          <div className="">{product.category.name}</div>
          <h2 className='font-bold text-xl'>{product.title.split(' ',2).join(" ")}</h2>

            <div className="flex items-center gap-1">
            <CiStar/>
            <p>{product.ratingsAverage} <span>{`(${product.ratingsQuantity})`}</span></p>
          </div>
          <h5 className="font-bold text-lg">{product.priceAfterDiscount ? <>
          
          <span className='text-green-600'>{product.priceAfterDiscount}EGP</span>
          <span className='text-gray-500 font-medium text-sm px-3 line-through'>{product.price}EGP</span>
          
          </>:<span className='text-green-600'>{product.price}EGP</span>} </h5>

        <ButtonCart Id={product.id}/>

        </div>

  )
}
AbortSignal