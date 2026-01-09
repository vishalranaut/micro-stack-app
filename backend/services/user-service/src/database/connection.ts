/**
 * Sequelize database connection
 */

import { Sequelize } from 'sequelize';
import { loadConfig } from '../../../shared/utils/config';
import { createLogger } from '../../../shared/utils/logger';

const config = loadConfig('user-service');
const logger = createLogger('Database');

export const sequelize = new Sequelize(config.databaseUrl, {
  dialect: 'postgres',
  logging: (msg) => {
    if (config.nodeEnv === 'development') {
      logger.debug(msg);
    }
  },
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
});

export const connectDatabase = async (): Promise<void> => {
  try {
    await sequelize.authenticate();
    logger.info('Database connection established successfully');
  } catch (error) {
    logger.error('Unable to connect to database', { error });
    throw error;
  }
};

