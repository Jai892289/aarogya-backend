import {z} from "zod";

export const createPatientSchema = z.object({
name:z.string().min(2),
phone:z.string().min(10)
})


export type createPatientSchemaType = z.infer<typeof createPatientSchema>



export const updatePatientSchema = createPatientSchema.partial();
export type updatePatientSchemaType = z.infer<typeof updatePatientSchema>