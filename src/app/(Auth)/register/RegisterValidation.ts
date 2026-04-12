import * as zod from "zod"

export const zolValidtion= zod.object({
    name:zod.string("Name Must be Text").nonempty('Name is required').min(3,"min 3 char").max(10,"max 10 char"),
    email:zod.email("Email isn't in format").nonempty("Email is required"),
    password:zod.string().nonempty("error password").regex(/^^(?=.*[A-Za-z])(?=.*\d).{6,}$/),
    rePassword:zod.string().nonempty("error password").regex(/^^(?=.*[A-Za-z])(?=.*\d).{6,}$/),
    phone:zod.string().nonempty('phone is required').regex(/01[0125][0-9]{8}/,"Phone Must be an Egyption number "),
}).refine(function(value){
  return  value.password===value.rePassword
},{error:"Passowrd are inmatch",path:['rePassword']})