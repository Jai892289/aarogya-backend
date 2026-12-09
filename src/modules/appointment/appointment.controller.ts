
import { Request, Response } from "express";
import { randomBytes } from "node:crypto";

import {
  createAppointmentSchema,
  updateAppointmentSchema,
} from "./appointment.validation.js";

import {
  createAppointment,
  getAllAppointments,
  getAppointmentById,
  getAppointmentsByPatientId,
  getAppointmentsByShopId,
  updateAppointmentStatus,
  updateAppointmentById,
  cancelAppointment,
} from "./appointment.service.js";

// 1. Create Appointment
export async function createAppointmentController(
  req: Request,
  res: Response
) {
  const result = createAppointmentSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: result.error.issues,
    });
  }

  const bookingCode = `APT-${randomBytes(4).toString("hex").toUpperCase()}`;

  const data = await createAppointment(result.data, bookingCode);

  return res.status(201).json({
    success: true,
    message: "Appointment booked successfully",
    data,
  });
}

// 2. Get All Appointments
export async function getAllAppointmentsController(
  req: Request,
  res: Response
) {
   const page = Number(req.query.page) || 1;
   const limit = Number(req.query.limit) || 10;
   
  const data = await getAllAppointments(page, limit);

  return res.status(200).json({
    success: true,
    message: "Appointments fetched successfully",
    data,
  });
}

// 3. Get Appointment By ID
export async function getAppointmentByIdController(
  req: Request,
  res: Response
) {
  const id = String(req.params.id);

  const data = await getAppointmentById(id);

  if (!data) {
    return res.status(404).json({
      success: false,
      message: "Appointment not found",
    });
  }

  return res.status(200).json({
    success: true,
    message: "Appointment fetched successfully",
    data,
  });
}

// 4. Get Appointments By Patient ID
export async function getAppointmentsByPatientIdController(
  req: Request,
  res: Response
) {
  const patientId = String(req.params.patientId);

  const data = await getAppointmentsByPatientId(patientId);

  return res.status(200).json({
    success: true,
    message: "Patient appointments fetched successfully",
    data,
  });
}

// 5. Get Appointments By Shop ID
export async function getAppointmentsByShopIdController(
  req: Request,
  res: Response
) {
  const shopId = String(req.params.shopId);

  const data = await getAppointmentsByShopId(shopId);

  return res.status(200).json({
    success: true,
    message: "Shop appointments fetched successfully",
    data,
  });
}

// 6. Update Appointment Status
export async function updateAppointmentStatusController(
  req: Request,
  res: Response
) {
  const id = String(req.params.id);
  const status = req.body.status;

  const data = await updateAppointmentStatus(id, status);

  return res.status(200).json({
    success: true,
    message: "Appointment status updated successfully",
    data,
  });
}

// 7. Update Appointment Details
export async function updateAppointmentController(
  req: Request,
  res: Response
) {
  const id = String(req.params.id);

  const result = updateAppointmentSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: result.error.issues,
    });
  }

  const data = await updateAppointmentById(id, result.data);

  return res.status(200).json({
    success: true,
    message: "Appointment updated successfully",
    data,
  });
}

// 8. Cancel Appointment
export async function cancelAppointmentController(
  req: Request,
  res: Response
) {
  const id = String(req.params.id);

  const data = await cancelAppointment(id);

  return res.status(200).json({
    success: true,
    message: "Appointment cancelled successfully",
    data,
  });
}
