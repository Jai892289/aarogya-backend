
import { Router } from "express";

import {
  createDoctorShopController,
  getDoctorShopController,
  getDoctorShopByIdController,
  getActiveDoctorsByShopIdController,
  updateDoctorShopController,
  deactivateDoctorShopController,
} from "./doctor-shop.controller.js";

const router = Router();

// 1. Create doctor-shop assignment
router.post("/", createDoctorShopController);

// 2. Get all doctor-shop assignments
router.get("/", getDoctorShopController);

// 3. Get assignment by ID
router.get("/:id", getDoctorShopByIdController);

// 4. Get active doctors by shop ID
router.get("/shop/:shopId/doctors", getActiveDoctorsByShopIdController);

// 5. Update assignment
router.patch("/shop/:shopId/:id", updateDoctorShopController);

// 6. Deactivate assignment
router.delete("/shop/:shopId/:id", deactivateDoctorShopController);

export default router;
