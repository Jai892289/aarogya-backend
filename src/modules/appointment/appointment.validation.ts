import { z } from "zod";

export const createAppointmentSchema = z.object({
  reason: z.string().min(2).optional(),
  age: z.number().int().positive().optional(),
  patientId: z.uuid(),
  doctorShopId: z.uuid(),
  appointmentAt: z.coerce.date(),
});


export type CreateAppointmentType = z.infer<typeof createAppointmentSchema>


export const updateAppointmentSchema = createAppointmentSchema.partial();

export type UpdateAppointmentInput = z.infer<typeof updateAppointmentSchema>;