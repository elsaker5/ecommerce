import { nextAuthConfig } from "@/nex-auth/nextauth.config";
import NextAuth from "next-auth";

const routHandler= NextAuth(nextAuthConfig)
export {routHandler as GET,routHandler as POST}