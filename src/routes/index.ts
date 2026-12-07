import { Router } from "express";
import medicalShopRoutes from "../modules/medical-shop/medical-shop.routes.js";
import doctorShopRoutes from "../modules/doctor-shop/doctor-shop.routes.js";
import patientRoutes from "../modules/patient/patient.routes.js";

const router = Router();

router.use("/medical-shops", medicalShopRoutes);

router.use("/doctor-shops", doctorShopRoutes);

router.use("/patients", patientRoutes);

export default router;

