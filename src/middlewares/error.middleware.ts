// import type { Request, Response, NextFunction } from "express";
// import { AppError } from "../utils/app-error.js";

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


export function errorMiddleware(
  error: Error | { message: string; statusCode: number },
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  console.error(error);

  if ("statusCode" in error) {
    return res.status(error.statusCode).json({
      success: false,
      message: error.message,
    });
  }

  return res.status(500).json({
    success: false,
    message: "Internal server error",
  });
}