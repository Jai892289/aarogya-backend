import { Request, Response } from "express";
import { createDoctorSchema, updateDoctorSchema } from "./doctor.validation.js";
import { error } from "node:console";
import { createDoctor, deactivateDoctorbyId, getAllDoctor, getAllDoctorbyId, updateDoctorbyId } from "./doctor.service.js";
import { success } from "zod";

export const createDoctorController = async (
  req: Request,
  res: Response
) => {
  const result = createDoctorSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: result.error.issues,
    });
  }

  const doctor = await createDoctor(result.data);

  return res.status(201).json({
    success: true,
    message: "Doctor created successfully",
    data: doctor,
  });
};


export async function getAllDoctorController(req: Request, res: Response) {
  const data = await getAllDoctor()

  return res.status(200).json({
    success: true,
    message: "Doctor fetched successfully",
    data
  })

}

export async function getDoctorbyIdController(req: Request, res: Response) {
  const doctorId = String(req.params.id);

  const data = await getAllDoctorbyId(doctorId)
  if (!data) {
    return res.status(404).json({
      success: false,
      message: "Doctor not found"
    })
  }

  return res.status(200).json({
    success: true,
    message: "Doctor fetched successfully",
    data
  })
}

export async function updateDoctorController(req: Request, res: Response) {
  const doctorId = String(req.params.id);
  const result = updateDoctorSchema.safeParse(req.body)

  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: result.error.issues,
    });
  }

  const data = await updateDoctorbyId(doctorId, result.data)
  if (!data) {
    return res.status(404).json({
      success: false,
      message: "Doctor not found"
    })
  }

  return res.status(200).json({
    success: true,
    message: "Doctor updated successfully",
    data
  })
}


export async function deactivateDoctorController(req: Request, res: Response) {
  const doctorId = String(req.params.id);

  const data = await deactivateDoctorbyId(doctorId)
  if (!data) {
    return res.status(404).json({
      success: false,
      message: "Doctor not found"
    })
  }

  return res.status(200).json({
    success: true,
    message: "Doctor deactivated successfully",
    data
  })
}



