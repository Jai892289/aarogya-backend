import { Router } from "express";
import medicalShopRoutes from "../modules/medical-shop/medical-shop.routes.js";
import doctorShopRoutes from "../modules/doctor-shop/doctor-shop.routes.js";

const router = Router();

router.use("/medical-shops", medicalShopRoutes);

router.use("/doctor-shops", doctorShopRoutes);

export default router;