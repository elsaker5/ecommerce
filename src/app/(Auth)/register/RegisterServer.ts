"use server"

import { zolValidtionType } from "./Register.Type";

export async function RegisterServer(data:zolValidtionType) {
        try {
    const res= await fetch(`https://ecommerce.routemisr.com/api/v1/auth/signup`,{
        method:'POST',
        body:JSON.stringify(data),
        headers:{'content-type':'application/json'}
    })
    const finalRes=await res.json()
    // console.log("finalRes",finalRes);
    return res.ok
   } catch (error) {
    console.log("error",error);
    
   }
}
