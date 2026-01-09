/**
 * Centralized error handling middleware
 */

import type { Request, Response, NextFunction } from 'express';

class AppError extends Error {
  public isOperational: boolean = true;
  public statusCode: number;
  public code: string;
  constructor(message: string, statusCode = 500, code = 'ERROR') {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

type ApiResponse = {
  success: boolean;
  error: {
    message: string;
    code: string;
    details?: unknown;
  };
};

function createLogger(name: string) {
  return {
    error: (msg: string, meta?: unknown) => {
      // Simple log to console; replace with real logger as needed
      // eslint-disable-next-line no-console
      console.error(`[${name}]`, msg, meta);
    },
  };
}

const logger = createLogger('ErrorHandler');

export const errorHandler = (
  err: Error | AppError,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  // Log error
  logger.error('Error occurred', {
    error: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method,
  });

  // Handle known operational errors
  if (err instanceof AppError && err.isOperational) {
    const response: ApiResponse = {
      success: false,
      error: {
        message: err.message,
        code: err.code,
        ...('details' in err && { details: (err as unknown as { details: unknown }).details }),
      },
    };

    res.status(err.statusCode).json(response);
    return;
  }

  // Handle unknown errors
  const response: ApiResponse = {
    success: false,
    error: {
      message: process.env.NODE_ENV === 'production' ? 'Internal server error' : err.message,
      code: 'INTERNAL_ERROR',
    },
  };

  res.status(500).json(response);
};

export const asyncHandler = (
  fn: (req: Request, res: Response, next: NextFunction) => Promise<unknown>
) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
