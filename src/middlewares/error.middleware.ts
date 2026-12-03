
import type { Request, Response } from "express";

export function errorMiddleware(
  error: Error,
  _req: Request,
  res: Response
) {
  console.error(error);

  return res.status(500).json({
    success: false,
    message: "Internal server error",
  });
}


