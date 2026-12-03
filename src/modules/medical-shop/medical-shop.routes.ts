
import { Router } from "express";

import {
  createMedicalShopController,
  deactivateMedicalShopController,
  getAllMedicalShopController,
  getMedicalShopByIdController,
  updateMedicalShopController,
} from "./medical-shop.controller.js";

const router = Router();

// Create medical shop
router.post("/", createMedicalShopController);
router.get("/", getAllMedicalShopController);
router.get("/:id", getMedicalShopByIdController);
router.delete("/:id", deactivateMedicalShopController);
router.patch("/:id", updateMedicalShopController);



export default router;
