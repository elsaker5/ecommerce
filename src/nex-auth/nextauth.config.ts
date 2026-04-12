import { jwtDecode } from "jwt-decode";
import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const nextAuthConfig:NextAuthOptions={
providers:[
  Credentials({
    credentials:{
        email:{label:"Email",placeholder:'Enter Email',type:'email'},
        password:{type:'password'},
    },
    authorize: async function(credentials) {
        
      const res = await fetch(`https://ecommerce.routemisr.com/api/v1/auth/signin`,{
            method:'post',
            body:JSON.stringify(credentials),
            headers:{'content-type':'application/json'}
        })
        const finalResult=await res.json()
        console.log("finalResult from auth",finalResult.user);
        if(res.ok){
          const {name,email}=finalResult.user;
         const data:{id:string}= jwtDecode(finalResult.token)
          return {
            name,
            email,
            id:data.id,
            credentialsToken:finalResult.token
          }
        }        
      return null
      
    },
    
  })
],
callbacks:{
jwt(params) {


    if(params.user){
      params.token.tokenJwt=params.user.credentialsToken
      params.token.id=params.user.id
    }
    console.log("params",params);
    return params.token
},

// الsession بتقولي الراجل authnticated ولا لا 
session(params) {
   params.session.user.id =params.token.id
    console.log("params.session",params.session);
    
    return params.session
},
},



pages:{
  signIn:'/login'
},

}