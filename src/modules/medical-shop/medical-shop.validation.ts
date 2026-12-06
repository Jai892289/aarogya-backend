
import { z } from "zod";

export const createMedicalShopSchema = z.object({
  // shopCode: z.string().min(1),
  name: z.string().min(2),
  ownerName: z.string().min(2),
  email: z.email().optional(),
  phone: z.string().min(10),
  address: z.string().min(3),
  city: z.string().min(2),
  state: z.string().min(2),
  postalCode: z.string().optional(),
  openingTime: z.string().min(1),
  closingTime: z.string().min(1),
});

export type CreateMedicalShopInput =
  z.infer<typeof createMedicalShopSchema>;


export const updateMedicalShopSchema = createMedicalShopSchema.partial();
export type UpdateMedicalShopInput = z.infer<typeof updateMedicalShopSchema>;


export const medicalShopIdSchema = z.uuid();


//partial - to amke field optional in zos
//objecct - for definign schema
//infer- for type 
//partial - for optional field 