import { prisma } from "../../lib/prisma.js";
import { createPatientSchemaType, updatePatientSchemaType } from "./patient.validation.js";

export function createPatient(data:createPatientSchemaType){
    return prisma.patient.create({
    data
    })
}

export function getAllPatients(){
    return prisma.patient.findMany()
}

export function getPatientById(id:string){
    return prisma.patient.findUnique({
        where:{
            id
        }
    })
}


export function getPatientByPhone (phone:string){
    return prisma.patient.findMany({
        where:{
phone
        }
    })
}


export function updatePatientById (id:string, data:updatePatientSchemaType){
    return prisma.patient.update({
        where:{
id
        },data
        
    })
}


