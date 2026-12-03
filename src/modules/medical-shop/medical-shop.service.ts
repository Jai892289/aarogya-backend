import { createDeflate } from "node:zlib";
import { prisma } from "../../lib/prisma.js"
import { CreateMedicalShopInput, UpdateMedicalShopInput } from "./medical-shop.validation.js";

export function createMedicalShop(data: CreateMedicalShopInput) {
    return prisma.medicalShop.create({
        data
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
