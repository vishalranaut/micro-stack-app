/**
 * Centralized logging utility
 */
export declare enum LogLevel {
    ERROR = "error",
    WARN = "warn",
    INFO = "info",
    DEBUG = "debug"
}
declare class Logger {
    private serviceName;
    constructor(serviceName: string);
    private formatLog;
    private log;
    error(message: string, metadata?: Record<string, unknown>): void;
    warn(message: string, metadata?: Record<string, unknown>): void;
    info(message: string, metadata?: Record<string, unknown>): void;
    debug(message: string, metadata?: Record<string, unknown>): void;
}
export declare const createLogger: (serviceName: string) => Logger;
export {};
//# sourceMappingURL=logger.d.ts.map