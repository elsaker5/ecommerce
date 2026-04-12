import * as zod from "zod"
import { zolValidtion } from "./RegisterValidation"
export type zolValidtionType=zod.infer<typeof zolValidtion>