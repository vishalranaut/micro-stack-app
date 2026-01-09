"use strict";
/**
 * Centralized error handling middleware
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.asyncHandler = exports.errorHandler = void 0;
const errors_1 = require("./errors");
const logger_1 = require("./logger");
const logger = (0, logger_1.createLogger)('ErrorHandler');
const errorHandler = (err, req, res, next) => {
    // Log error
    logger.error('Error occurred', {
        error: err.message,
        stack: err.stack,
        path: req.path,
        method: req.method,
    });
    // Handle known operational errors
    if (err instanceof errors_1.AppError && err.isOperational) {
        const response = {
            success: false,
            error: {
                message: err.message,
                code: err.code,
                ...(('details' in err) && { details: err.details }),
            },
        };
        res.status(err.statusCode).json(response);
        return;
    }
    // Handle unknown errors
    const response = {
        success: false,
        error: {
            message: process.env.NODE_ENV === 'production'
                ? 'Internal server error'
                : err.message,
            code: 'INTERNAL_ERROR',
        },
    };
    res.status(500).json(response);
};
exports.errorHandler = errorHandler;
const asyncHandler = (fn) => {
    return (req, res, next) => {
        Promise.resolve(fn(req, res, next)).catch(next);
    };
};
exports.asyncHandler = asyncHandler;
//# sourceMappingURL=errorHandler.js.map