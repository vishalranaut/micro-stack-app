"use strict";
/**
 * Centralized logging utility
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.createLogger = exports.LogLevel = void 0;
var LogLevel;
(function (LogLevel) {
    LogLevel["ERROR"] = "error";
    LogLevel["WARN"] = "warn";
    LogLevel["INFO"] = "info";
    LogLevel["DEBUG"] = "debug";
})(LogLevel || (exports.LogLevel = LogLevel = {}));
class Logger {
    serviceName;
    constructor(serviceName) {
        this.serviceName = serviceName;
    }
    formatLog(level, message, metadata) {
        return {
            timestamp: new Date().toISOString(),
            level,
            message,
            service: this.serviceName,
            ...(metadata && { metadata }),
        };
    }
    log(level, message, metadata) {
        const logEntry = this.formatLog(level, message, metadata);
        if (process.env.NODE_ENV === 'production') {
            console.log(JSON.stringify(logEntry));
        }
        else {
            const colorMap = {
                [LogLevel.ERROR]: '\x1b[31m', // Red
                [LogLevel.WARN]: '\x1b[33m', // Yellow
                [LogLevel.INFO]: '\x1b[36m', // Cyan
                [LogLevel.DEBUG]: '\x1b[90m', // Gray
            };
            const reset = '\x1b[0m';
            console.log(`${colorMap[level]}[${level.toUpperCase()}]${reset} ${logEntry.timestamp} [${this.serviceName}] ${message}`, metadata || '');
        }
    }
    error(message, metadata) {
        this.log(LogLevel.ERROR, message, metadata);
    }
    warn(message, metadata) {
        this.log(LogLevel.WARN, message, metadata);
    }
    info(message, metadata) {
        this.log(LogLevel.INFO, message, metadata);
    }
    debug(message, metadata) {
        this.log(LogLevel.DEBUG, message, metadata);
    }
}
const createLogger = (serviceName) => new Logger(serviceName);
exports.createLogger = createLogger;
//# sourceMappingURL=logger.js.map