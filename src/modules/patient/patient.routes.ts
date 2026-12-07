
import { Router } from "express";

import {
  createPatientController,
  getAllPatientsController,
  getPatientByIdController,
  getPatientByPhoneController,
  updatePatientController,
} from "./patient.controller.js";

const router = Router();

// 1. Create patient
router.post("/", createPatientController);

// 2. Get all patients
router.get("/", getAllPatientsController);

// 3. Get patients by phone
router.get("/phone/:phone", getPatientByPhoneController);

// 4. Get patient by ID
router.get("/:id", getPatientByIdController);

// 5. Update patient
router.patch("/:id", updatePatientController);

export default router;
