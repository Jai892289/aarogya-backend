
import { Request, Response } from "express";

import {
  createPatientSchema,
  updatePatientSchema,
} from "./patient.validation.js";

import {
  createPatient,
  getAllPatients,
  getPatientById,
  getPatientByPhone,
  updatePatientById,
} from "./patient.service.js";

// 1. Create Patient
export async function createPatientController(
  req: Request,
  res: Response
) {
  const result = createPatientSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: result.error.issues,
    });
  }

  const data = await createPatient(result.data);

  return res.status(201).json({
    success: true,
    message: "Patient created successfully",
    data,
  });
}

// 2. Get All Patients
export async function getAllPatientsController(
  req: Request,
  res: Response
) {
  const data = await getAllPatients();

  return res.status(200).json({
    success: true,
    message: "Patients fetched successfully",
    data,
  });
}

// 3. Get Patient By ID
export async function getPatientByIdController(
  req: Request,
  res: Response
) {
  const id = String(req.params.id);

  const data = await getPatientById(id);

  if (!data) {
    return res.status(404).json({
      success: false,
      message: "Patient not found",
    });
  }

  return res.status(200).json({
    success: true,
    message: "Patient fetched successfully",
    data,
  });
}

// 4. Get Patients By Phone
export async function getPatientByPhoneController(
  req: Request,
  res: Response
) {
  const phone = String(req.params.phone);

  const data = await getPatientByPhone(phone);

  return res.status(200).json({
    success: true,
    message: "Patients fetched successfully",
    data,
  });
}

// 5. Update Patient
export async function updatePatientController(
  req: Request,
  res: Response
) {
  const id = String(req.params.id);

  const result = updatePatientSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: result.error.issues,
    });
  }

  const data = await updatePatientById(id, result.data);

  return res.status(200).json({
    success: true,
    message: "Patient updated successfully",
    data,
  });
}
