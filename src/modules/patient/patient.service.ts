import { prisma } from "../../lib/prisma.js";
import { createPatientSchemaType } from "./patient.validation.js";

export function createPatient(data:createPatientSchemaType){
    return prisma.patient.create({
    data
    })
}