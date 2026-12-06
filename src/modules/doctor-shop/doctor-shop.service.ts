import { prisma } from "../../lib/prisma.js";
import { CreateDoctorShopInput } from "./doctor-shop.validation.js";

export function createDoctorShop(data:CreateDoctorShopInput){
    return prisma.doctorShop.create({
        data
    })
}