import { includes } from "zod";
import { prisma } from "../../lib/prisma.js";
import { pagination } from "../../utils/pagination.js";

import {
  CreateAppointmentType,
  UpdateAppointmentInput,
} from "./appointment.validation.js";
import { AppointmentStatus } from "../../generated/prisma/enums.js";
import { createError } from "../../utils/app-error.js";

export async function createAppointment(
  data: CreateAppointmentType,
  bookingCode: string,
) {
  const patient = await prisma.patient.findUnique({
    where: {
      id: data.patientId,
    },
  });

  if (!patient) {
    throw new Error("Patient not found");
  }

  const doctorShop = await prisma.doctorShop.findUnique({
    where: {
      id: data.doctorShopId,
    },
    include: {
      doctor: true,
    },
  });

  if (!doctorShop) {
    throw new Error("Doctor not found in this clinic");
  }

  if (!doctorShop.isActive || !doctorShop.doctor.isActive) {
    throw new Error("Doctor is not active in this clinic");
  }

  const consultationFee = doctorShop.consultationFee;

  return prisma.appointment.create({
    data: {
      bookingCode,
      patientId: data.patientId,
      doctorShopId: data.doctorShopId,
      appointmentAt: data.appointmentAt,
      age: data.age,
      reason: data.reason,
      consultationFee,
    },
  });
}

export async function getAllAppointments(page = 1, limit = 10, search?:string) {
  const { skip, take } = pagination(page, limit);

  const[data, total]= await Promise.all([
    prisma.appointment.findMany({
      skip,
      take,
      where:{
        OR:[
          {patient:{
            name:{contains:search, mode:"insensitive"}
          }},
          {patient:{
            phone:{contains:search}
          }}
        ]
      },
      orderBy:{
        createdAt:"desc"
      }
    }),
    prisma.appointment.count({
       where:{
        OR:[
          {patient:{
            name:{contains:search, mode:"insensitive"}
          }},
          {patient:{
            phone:{contains:search}
          }}
        ]
      },
    })

  ])

  return {
    data,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
}


export async function getAppointmentById(id: string) {
  const appointment = await prisma.appointment.findUnique({
    where: { id }
  });

  if (!appointment) {
    throw createError("Appointment not found", 404);
  }

  return appointment;
}
// export function getAppointmentById(id: string) {
//   return prisma.appointment.findUnique({
//     where: {
//       id,
//     },
//   });
// }

export function getAppointmentsByPatientId(patientId: string) {
  return prisma.appointment.findMany({
    where: {
      patientId,
    },
  });
}

export function getAppointmentsByShopId(shopId: string) {
  return prisma.appointment.findMany({
    where: {
      doctorShopId: {
        shopId,
      },
    },
  });
}

export function updateAppointmentStatus(id: string, status: AppointmentStatus) {
  return prisma.appointment.update({
    where: {
      id,
    },
    data: {
      status,
    },
  });
}

export function updateAppointmentById(
  id: string,
  data: UpdateAppointmentInput,
) {
  return prisma.appointment.update({
    where: {
      id,
    },
    data,
  });
}

export function cancelAppointment(id: string) {
  return prisma.appointment.update({
    where: {
      id,
    },
    data: {
      status: "CANCELLED",
    },
  });
}
