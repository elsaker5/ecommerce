'use server'

import { decodeAuthUserToken } from "../utils";

export async function addProductToCart(Id:string){
   const userToken= await decodeAuthUserToken()
   if(userToken){
     try {
      const res=await fetch('https://ecommerce.routemisr.com/api/v2/cart',{
            method:'post',
            headers:{token:userToken,'Content-Type':'application/json'},
            body:JSON.stringify({"productId": Id})
        })
        
        const finalRes=await res.json()
        console.log("finalRes from cart",finalRes);
        return finalRes;
    } catch (error) {
        console.log("error",error);
        
    }
   }
   else{
  throw new Error('No user token');
}
}












