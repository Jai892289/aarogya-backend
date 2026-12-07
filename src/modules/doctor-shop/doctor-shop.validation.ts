import { z } from "zod";

export const createDoctorShopSchema = z.object({
    doctorId: z.uuid(),
    shopId: z.uuid(),
    consultationFee: z.number().positive(),
})

export type CreateDoctorShopInput = z.infer<typeof createDoctorShopSchema>


export const updateDoctorShopSchema = createDoctorShopSchema.partial();
export type UpdateDoctorShopInput = z.infer<typeof updateDoctorShopSchema>