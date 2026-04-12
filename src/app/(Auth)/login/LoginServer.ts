"use server"
import { cookies } from "next/headers";
import { zolValidtionType } from "./Login.Type";

export async function LoginServer(data:zolValidtionType) {
        try {
    const res= await fetch(`https://ecommerce.routemisr.com/api/v1/auth/signin`,{
        method:'POST',
        body:JSON.stringify(data),
        headers:{'content-type':'application/json'}
    })
    const finalRes=await res.json()
    console.log("finalRes from  Loginnn",finalRes);
    if(res.ok){
       const cookie=await cookies()
       cookie.set("tkn",finalRes.token,{
        httpOnly:true,
        sameSite:"lax",
       })
       return true
    }
    return false
   } catch (error) {
    console.log("error",error); 
}
}
