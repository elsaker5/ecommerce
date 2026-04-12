import * as zod from "zod"
import { zolValidtion } from "./LoginValidation"
export type zolValidtionType=zod.infer<typeof zolValidtion>