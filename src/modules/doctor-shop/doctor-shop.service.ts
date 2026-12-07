import { prisma } from "../../lib/prisma.js";
import {
  CreateDoctorShopInput,
  UpdateDoctorShopInput,
} from "./doctor-shop.validation.js";

export function createDoctorShop(data: CreateDoctorShopInput) {
  return prisma.doctorShop.create({
    data,
  });
}

export function getDoctorShop() {
  return prisma.doctorShop.findMany();
}

export function getDoctorShopById(id: string) {
  return prisma.doctorShop.findUnique({
    where: {
      id,
    },
  });
}

export function getActiveDoctorsByShopId(shopId: string) {
  return prisma.doctorShop.findMany({
    where: {
      shopId,
      isActive: true,
      doctor: {
        isActive: true,
      },
    },
    include: {
      doctor: true,
    },
  });
}

export function updateDoctorShopById(
  shopId: string,
  id: string,
  data: UpdateDoctorShopInput,
) {
  return prisma.doctorShop.update({
    where: {
      shopId,
      id,
    },
    data,
  });
}


export function deactivateDoctorShopById(
  shopId: string,
  id: string,
) {
  return prisma.doctorShop.update({
    where: {
      shopId,
      id,
    },
    data:{
isActive:false
    }
  });
}