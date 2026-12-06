import {z} from "zod";


export const createDoctorSchema = z.object({
  name: z.string().min(2),
  email: z.email().optional(),
  phone: z.string().min(10),
  specialization: z.string().min(2),
  qualification: z.string().optional(),
  experience: z.number().int().nonnegative().optional(),
})


export type CreateDoctorInput = z.infer<typeof createDoctorSchema>

export const updateDoctorSchema = createDoctorSchema.partial();
export type UpdateDoctorInput = z.infer<typeof updateDoctorSchema>