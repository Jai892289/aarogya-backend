import { Request, Response } from "express";

import {
  createDoctorShopSchema,
  updateDoctorShopSchema,
} from "./doctor-shop.validation.js";

import {
  createDoctorShop,
  getDoctorShop,
  getActiveDoctorsByShopId,
  updateDoctorShopById,
  deactivateDoctorShopById,
  getDoctorShopById
} from "./doctor-shop.service.js";

// 1. Create Doctor-Shop Assignment
export async function createDoctorShopController(
  req: Request,
  res: Response
) {
  const result = createDoctorShopSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: result.error.issues,
    });
  }

  const data = await createDoctorShop(result.data);

  return res.status(201).json({
    success: true,
    message: "Doctor added to shop successfully",
    data,
  });
}

// 2. Get All Doctor-Shop Assignments
export async function getDoctorShopController(
  req: Request,
  res: Response
) {
  const data = await getDoctorShop();

  return res.status(200).json({
    success: true,
    message: "Doctor-shop assignments fetched successfully",
    data,
  });
}

// 3. Get Doctor-Shop Assignment By ID
export async function getDoctorShopByIdController(
  req: Request,
  res: Response
) {
  const id = String(req.params.id);

  const data = await getDoctorShopById(id);

  if (!data) {
    return res.status(404).json({
      success: false,
      message: "Doctor-shop assignment not found",
    });
  }

  return res.status(200).json({
    success: true,
    message: "Doctor-shop assignment fetched successfully",
    data,
  });
}

// 4. Get Active Doctors By Shop ID
export async function getActiveDoctorsByShopIdController(
  req: Request,
  res: Response
) {
  const shopId = String(req.params.shopId);

  const data = await getActiveDoctorsByShopId(shopId);

  return res.status(200).json({
    success: true,
    message: "Active doctors fetched successfully",
    data,
  });
}

// 5. Update Doctor-Shop Assignment
export async function updateDoctorShopController(
  req: Request,
  res: Response
) {
  const shopId = String(req.params.shopId);
  const id = String(req.params.id);

  const result = updateDoctorShopSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: result.error.issues,
    });
  }

  const data = await updateDoctorShopById(
    shopId,
    id,
    result.data
  );

  return res.status(200).json({
    success: true,
    message: "Doctor-shop assignment updated successfully",
    data,
  });
}

// 6. Deactivate Doctor-Shop Assignment
export async function deactivateDoctorShopController(
  req: Request,
  res: Response
) {
  const shopId = String(req.params.shopId);
  const id = String(req.params.id);

  const data = await deactivateDoctorShopById(shopId, id);

  return res.status(200).json({
    success: true,
    message: "Doctor-shop assignment deactivated successfully",
    data,
  });
}
