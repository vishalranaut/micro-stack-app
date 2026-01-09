/**
 * API Gateway routes
 */

import { Router, Request, Response } from 'express';
import { config } from '../config';
import { createServiceProxy } from '../middleware/proxy';
import { authenticate } from '../middleware/auth';

const router = Router();

// Health check
router.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    service: 'api-gateway',
    timestamp: new Date().toISOString(),
  });
});

// Auth service routes (no authentication required)
router.use(
  '/api/auth',
  createServiceProxy({
    target: config.authServiceUrl,
    pathRewrite: {
      '^/api/auth': '/api/auth',
    },
  })
);

// User service routes (authentication required)
router.use(
  '/api/users',
  authenticate,
  createServiceProxy({
    target: config.userServiceUrl,
    pathRewrite: {
      '^/api/users': '/api/users',
    },
  })
);

export default router;

