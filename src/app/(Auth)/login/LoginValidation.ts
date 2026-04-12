import * as zod from "zod"

export const zolValidtion= zod.object({
    email:zod.email("Email isn't in format").nonempty("Email is required"),
    password:zod.string().nonempty("error password").regex(/^^(?=.*[A-Za-z])(?=.*\d).{6,}$/),
})