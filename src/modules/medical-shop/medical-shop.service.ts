import { prisma } from "../../lib/prisma.js"
import { CreateMedicalShopInput, UpdateMedicalShopInput } from "./medical-shop.validation.js";
import { shopCodeGenerate } from "../../utils/generate-shop-code.js";


export function createMedicalShop(data: CreateMedicalShopInput) {
    const shopCode = shopCodeGenerate()
    return prisma.medicalShop.create({
        data:{
        ...data,
        shopCode
        }
    })
}

export function getMedicalShop() {
    return prisma.medicalShop.findMany({
        where: {
            isActive: true
        }, orderBy: {
            createdAt: "desc"
        }
    })
}

export function getMedicalShopbyId(id: string) {
    return prisma.medicalShop.findUnique({
        where: {
            id
        }
    })
}

export function deactivateShopbyId(id: string) {
    return prisma.medicalShop.update({
        where: {
            id
        },
        data: {
            isActive: false
        }
    })
}

export function updateShopbyId(id: string, data: UpdateMedicalShopInput) {
    return prisma.medicalShop.update({
        where: {
            id
        },
        data
    })
}
