import { Router } from "express";
import { createDoctorController, deactivateDoctorController, getAllDoctorController, getDoctorbyIdController, updateDoctorController } from "./doctor.controller.js";

const router = Router()

router.post("/", createDoctorController);
router.get("/", getAllDoctorController);
router.get("/:id", getDoctorbyIdController);
router.patch("/:id", updateDoctorController);
router.delete("/:id", deactivateDoctorController);


export default router;
