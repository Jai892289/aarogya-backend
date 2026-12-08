
import { Router } from "express";

import medicalShopRoutes from "../modules/medical-shop/medical-shop.routes.js";
import doctorRoutes from "../modules/doctor/doctor.routes.js";
import doctorShopRoutes from "../modules/doctor-shop/doctor-shop.routes.js";
import patientRoutes from "../modules/patient/patient.routes.js";
import appointmentRoutes from "../modules/appointment/appointment.routes.js";

const router = Router();

router.use("/medical-shops", medicalShopRoutes);
router.use("/doctors", doctorRoutes);
router.use("/doctor-shops", doctorShopRoutes);
router.use("/patients", patientRoutes);
router.use("/appointments", appointmentRoutes);

export default router;