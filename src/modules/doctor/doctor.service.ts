import { prisma } from "../../lib/prisma.js"
import { CreateDoctorInput, UpdateDoctorInput } from "./doctor.validation.js";


export function createDoctor (data:CreateDoctorInput){
return prisma.doctor.create({
    data
})
}


export function getAllDoctor(){
    return prisma.doctor.findMany({
        where:{
            isActive:true
        },
        orderBy:{
            createdAt:"desc"
        }
    })
}


export function getAllDoctorbyId(id:string){
return prisma.doctor.findUnique({
    where:{
        id
    }
})
}

export function updateDoctorbyId(id:string, data:UpdateDoctorInput){
    return prisma.doctor.update({
        where:{
            id
        },
        data
    })
}

export function deactivateDoctorbyId (id:string){
    return prisma.doctor.update({
        where:{
            id
        },
        data:{
            isActive:false
        }
    })
}