
import express from "express";
import cors from "cors";
import helmet from "helmet";

import corsOptions from "../src/config/cors.js"
import { notFoundMiddleware } from "./middlewares/not-found.middleware.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";
import apiRoutes from "./routes/index.js";
const app = express();

// Security middleware
app.use(helmet());

// CORS configuration
app.use(corsOptions);

// Parse incoming JSON
app.use(express.json());

// Parse URL-encoded data
app.use(express.urlencoded({ extended: true }));

app.use("/api", apiRoutes);

// Health check
app.get("/api/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "AarogyaOne API is running",
  });
});

// Handle unknown routes
app.use(notFoundMiddleware);

// Central error handler
app.use(errorMiddleware);

export default app;