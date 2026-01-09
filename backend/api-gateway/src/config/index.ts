/**
 * API Gateway configuration
 */

import dotenv from 'dotenv';

dotenv.config();

const logger = console;

export interface GatewayConfig {
  port: number;
  nodeEnv: string;
  authServiceUrl: string;
  userServiceUrl: string;
  jwtSecret: string;
}

function getEnvVar(key: string, defaultValue?: string): string {
  const value = process.env[key] || defaultValue;
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

function getEnvVarOptional(key: string, defaultValue: string): string {
  return process.env[key] || defaultValue;
}

export const config: GatewayConfig = {
  port: parseInt(getEnvVarOptional('PORT', '3000'), 10),
  nodeEnv: getEnvVarOptional('NODE_ENV', 'development'),
  authServiceUrl: getEnvVar('AUTH_SERVICE_URL'),
  userServiceUrl: getEnvVar('USER_SERVICE_URL'),
  jwtSecret: getEnvVar('JWT_SECRET'),
};

logger.info('API Gateway configuration loaded', {
  port: config.port,
  nodeEnv: config.nodeEnv,
  authServiceUrl: config.authServiceUrl,
  userServiceUrl: config.userServiceUrl,
});
