import { categoryTybe, productTybe } from "../type";

export async function getAllProducts():Promise<productTybe[] |undefined>
 {
    try {
      const res=await fetch(`https://ecommerce.routemisr.com/api/v1/products`)
     const data= await res.json()
     return data.data
     
     
    } catch (error) {
      console.log("error",error);
    }
  }


export async function getProductsDetails(id:string):Promise<productTybe |undefined>
     {
        try {
          const res=await fetch(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
         const data= await res.json()
         return data.data
         
         
        } catch (error) {
          console.log("error",error);
        }
      }


export async function getAllCategories():Promise<categoryTybe[] |undefined>
 {
    try {
      const res=await fetch(`https://ecommerce.routemisr.com/api/v1/categories`)
     const data= await res.json()
     return data.data
    } catch (error) {
      console.log("error",error);
    }
  }