import { includes } from "zod";
import { prisma } from "../../lib/prisma.js";
import {
  CreateAppointmentType,
  UpdateAppointmentInput,
} from "./appointment.validation.js";
import { AppointmentStatus } from "../../generated/prisma/enums.js";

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

export function getAllAppointments() {
  return prisma.appointment.findMany();
}

export function getAppointmentById(id: string) {
  return prisma.appointment.findUnique({
    where: {
      id,
    },
  });
}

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
