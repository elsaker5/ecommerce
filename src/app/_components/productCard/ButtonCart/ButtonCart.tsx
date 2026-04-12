'use client'
import { addProductToCart } from '@/app/cart/cart.action'
import { Button } from '@/components/ui/button';
import { FaPlus } from 'react-icons/fa6'

interface addToCartButtonType{
    Id:string
}
export default  function ButtonCart({Id}:addToCartButtonType) {

async function  myAddCart(){
    await addProductToCart(Id)

  }
  return (
    <div className="absolute cursor-pointer right-0 bottom-1.5 m-3 p-2.5 rounded-full text-white bg-amber-600">
          <Button onClick={myAddCart}><FaPlus /></Button>
        </div>
  )
}






