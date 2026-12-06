import { Request, Response } from "express";
import { createMedicalShopSchema } from "./medical-shop.validation.js";
import { createMedicalShop, deactivateShopbyId, getMedicalShop, getMedicalShopbyId, updateShopbyId } from "./medical-shop.service.js";
import { medicalShopIdSchema } from "./medical-shop.validation.js";

export async function createMedicalShopController(
  req: Request,
  res: Response
) {
  // Taking data from request body
  const result = createMedicalShopSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      success: false,
      errors: result.error.issues,
    });
  }

  const shop = await createMedicalShop(result.data);

return res.status(201).json({
  success: true,
  statusCode: 201,
  message: "Medical shop created successfully",
  data: shop,
});
}

export async function getAllMedicalShopController(
  req: Request,
  res: Response
) {
  const data = await getMedicalShop();

  return res.status(200).json({
    success: true,
    statusCode: 200,
    message: "Medical shops fetched successfully",
    data,
  });
}



export async function getMedicalShopByIdController(
  req: Request,
  res: Response
) {
  const id = String(req.params.id);

  const data = await getMedicalShopbyId(id);

  if (!data) {
    return res.status(404).json({
      success: false,
      statusCode: 404,
      message: "Medical shop not found",
    });
  }

  return res.status(200).json({
    success: true,
    statusCode: 200,
    message: "Medical shop fetched successfully",
    data,
  });
}


export async function deactivateMedicalShopController(
  req: Request,
  res: Response
) {
  const id = String(req.params.id);
  

  const shop = await deactivateShopbyId(id);

  if (!shop) {
    return res.status(404).json({
      success: false,
      message: "Medical shop not found",
    });
  }

  return res.status(200).json({
    success: true,
    statusCode: 200,
    message: "Medical shop deactivated successfully",
    data: shop,
  });
}

export async function updateMedicalShopController(req:Request, res:Response) {

  const id = String(req.params.id);
  const result = createMedicalShopSchema.safeParse(req.body)

    if (!result.success) {
    return res.status(400).json({
      success: false,
      message: "Invalid input",
      errors: result.error.issues,
    });
  }
  const shop =  await updateShopbyId(id, result.data)

   return res.status(200).json({
    success: true,
    statusCode: 200,
    message: "Medical shop updated successfully",
    data: shop,
  });
}

// updateShopbyId