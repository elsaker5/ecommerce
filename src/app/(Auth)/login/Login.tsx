"use client"
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"
import { zolValidtionType } from "./Login.Type";
import { zolValidtion } from "./LoginValidation";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

/*
{
    "email":"ahmedmuttii4012@gmail.com",
    "password":"Ahmed@123",
}
*/

export default function Login() {
const router=useRouter()
   const {handleSubmit,control}= useForm<zolValidtionType>({
   resolver:zodResolver(zolValidtion),
    defaultValues:{
        email:"",
        password:""
    }
   })
  async function myHandleSubmit(data:zolValidtionType){
  const res=await  signIn("credentials",{redirect:false,...data})
    if(res?.ok){
    toast.success('Account Created Success',{position:'top-right'})
  setTimeout(function(){

  router.push('/')

  },2000)
    }else{
  toast.error('error',{position:'top-right'})
  }





  //   console.log("registier",data);
  // const LoginCheck= await  LoginServer(data)
  // console.log("LoginCheck",LoginCheck);
  // if(LoginCheck){
  //   toast.success('Account Created Success',{position:'top-right'})
  // setTimeout(function(){

  // router.push('/')

  // },2000)
  // }else{
  // toast.error('error',{position:'top-right'})
  // }

   }
  return (
    <form className="flex flex-col gap-3" onSubmit={handleSubmit(myHandleSubmit)}>
        <Controller
              name="email"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="email">
                    Email Address
                  </FieldLabel>
                  <Input
                    {...field}
                    id="email"
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter your email"
                    autoComplete="off"
                    type="email"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
        <Controller
              name="password"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="password">
                    Password
                  </FieldLabel>
                  <Input
                    {...field}
                    id="password"
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter your password"
                    autoComplete="off"
                    type="password"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

<Button className="bg-green-700 p-5 hover:bg-green-800">Login</Button>
    </form>
  )
}
