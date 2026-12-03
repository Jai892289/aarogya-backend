import { Router } from "express";
import medicalShopRoutes from "../modules/medical-shop/medical-shop.routes.js";

const router = Router();

router.use("/medical-shops", medicalShopRoutes);

export default router;