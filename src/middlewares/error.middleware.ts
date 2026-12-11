// import type { Request, Response, NextFunction } from "express";
// import { AppError } from "../utils/app-error.js";

// import { NextFunction } from "express";

// export function errorMiddleware(
//   error: Error,
//   _req: Request,
//   res: Response,
//   _next: NextFunction
// ) {
//   console.error(error);

//     if (error instanceof AppError) {
//     return res.status(error.statusCode).json({
//       success: false,
//       message: error.message
//     });
//   }

//   return res.status(500).json({
//     success: false,
//     message: "Internal server error",
//   });
// }


import type { Request, Response, NextFunction } from "express";
import { handlePrismaError } from "../utils/prisma-error.js";

export function errorMiddleware(
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  const handledError = handlePrismaError(error);

  console.error(handledError);

  if (
    handledError instanceof Error &&
    "statusCode" in handledError &&
    typeof handledError.statusCode === "number"
  ) {
    return res.status(handledError.statusCode).json({
      success: false,
      message: handledError.message,
    });
  }

  return res.status(500).json({
    success: false,
    message: "Internal server error",
  });
}