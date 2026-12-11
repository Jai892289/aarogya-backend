import { Prisma } from "../generated/prisma/client.js";
import { createError } from "./app-error.js";

export function handlePrismaError(error: any) {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    switch (error.code) {
      case "P2002":
        return createError("Record already exists", 409);

      case "P2003":
        return createError("Invalid reference", 400);

      case "P2025":
        return createError("Record not found", 404);
    }
  }

  return error;
}