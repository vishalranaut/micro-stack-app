/**
 * Configuration utility with environment variable validation
 */

import { ServiceConfig } from '../types';
import { createLogger } from './logger';

const logger = createLogger('Config');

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

export function loadConfig(serviceName: string): ServiceConfig {
  try {
    const config: ServiceConfig = {
      port: parseInt(getEnvVarOptional('PORT', '3000'), 10),
      nodeEnv: getEnvVarOptional('NODE_ENV', 'development'),
      databaseUrl: getEnvVar('DATABASE_URL'),
      jwtSecret: getEnvVar('JWT_SECRET'),
      jwtExpiresIn: getEnvVarOptional('JWT_EXPIRES_IN', '7d'),
      serviceName,
    };

    logger.info('Configuration loaded successfully', {
      port: config.port,
      nodeEnv: config.nodeEnv,
      serviceName: config.serviceName,
    });

    return config;
  } catch (error) {
    logger.error('Failed to load configuration', { error });
    throw error;
  }
}

