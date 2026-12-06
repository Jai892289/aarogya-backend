import { Request, Response } from "express";
import { createDoctorShopSchema } from "./doctor-shop.validation.js";
import { createDoctorShop } from "./doctor-shop.service.js";

export async function createDoctorShopController(req: Request, res: Response) {

    const result = createDoctorShopSchema.safeParse(req.body)
    if (!result.success) {
        return res.status(400).json({
            success: false,
            errors: result.error.issues,
        });
    }

    const data = await createDoctorShop(result.data)
    return res.status(201).json({
        success: true,
        message: "Doctor added to shop sucessfully",
        data
    })
}