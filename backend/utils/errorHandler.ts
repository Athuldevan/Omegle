import { Request, Response, NextFunction } from "express";
import { AppError } from "./AppError";

interface ErrorResponse {
  success: false;
  message: string;
  code?: string;
  errors?: unknown;
  stack?: string;
}

export const errorHandler = (
  err: unknown,
  req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  let statusCode = 500;
  let message = "Internal Server Error";
  let code = "INTERNAL_SERVER_ERROR";
  let errors: unknown;

  if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
    code = err.code ?? "APP_ERROR";
  } else if (err instanceof SyntaxError && "body" in err) {
    // Malformed JSON payload from express.json()
    statusCode = 400;
    message = "Invalid JSON payload";
    code = "INVALID_JSON";
  } else if (err instanceof Error) {
    // Optional: map third-party errors (e.g., JWT, Zod, Prisma) here
    if (err.name === "UnauthorizedError" || err.name === "JsonWebTokenError") {
      statusCode = 401;
      message = "Invalid or missing authentication token";
      code = "UNAUTHORIZED";
    } else if (err.name === "TokenExpiredError") {
      statusCode = 401;
      message = "Authentication token has expired";
      code = "TOKEN_EXPIRED";
    }
  }

  // Log full details on the server for debugging and observability
  console.error(
    `[${req.method} ${req.originalUrl}] -> ${statusCode} (${code})`,
    err,
  );

  const payload: ErrorResponse = {
    success: false,
    message:
      process.env.NODE_ENV === "production" && statusCode >= 500
        ? "Internal Server Error"
        : message,
    code,
  };

  if (errors !== undefined) {
    payload.errors = errors;
  }

  if (process.env.NODE_ENV === "development" && err instanceof Error) {
    payload.stack = err.stack;
  }

  res.status(statusCode).json(payload);
};
