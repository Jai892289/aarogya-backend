
import { Router } from "express";

import {
  createAppointmentController,
  getAllAppointmentsController,
  getAppointmentByIdController,
  getAppointmentsByPatientIdController,
  getAppointmentsByShopIdController,
  updateAppointmentStatusController,
  updateAppointmentController,
  cancelAppointmentController,
} from "./appointment.controller.js";

const router = Router();

// 1. Create appointment
router.post("/", createAppointmentController);

// 2. Get all appointments
router.get("/", getAllAppointmentsController);

// 3. Get appointments by patient ID
router.get("/patient/:patientId", getAppointmentsByPatientIdController);

// 4. Get appointments by shop ID
router.get("/shop/:shopId", getAppointmentsByShopIdController);

// 5. Update appointment status
router.patch("/:id/status", updateAppointmentStatusController);

// 6. Update appointment details
router.patch("/:id", updateAppointmentController);

// 7. Cancel appointment
router.delete("/:id", cancelAppointmentController);

// 8. Get appointment by ID
router.get("/:id", getAppointmentByIdController);

export default router;
