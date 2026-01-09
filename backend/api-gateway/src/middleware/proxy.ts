/**
 * Proxy middleware for routing to microservices
 */

import { createProxyMiddleware, Options } from 'http-proxy-middleware';
import { Request, Response } from 'express';
import { createLogger } from '../../shared/utils/logger';

const logger = createLogger('Proxy');

export interface ProxyConfig {
  target: string;
  pathRewrite?: Record<string, string>;
  onProxyReq?: (proxyReq: Request, req: Request, res: Response) => void;
  onProxyRes?: (proxyRes: Response, req: Request, res: Response) => void;
  onError?: (err: Error, req: Request, res: Response) => void;
}

/**
 * Create proxy middleware with logging
 */
export const createServiceProxy = (config: ProxyConfig) => {
  const proxyOptions: Options = {
    target: config.target,
    changeOrigin: true,
    pathRewrite: config.pathRewrite || {},
    onProxyReq: (proxyReq, req) => {
      logger.debug('Proxying request', {
        method: req.method,
        path: req.path,
        target: config.target,
      });
      if (config.onProxyReq) {
        config.onProxyReq(proxyReq as unknown as Request, req, {} as Response);
      }
    },
    onProxyRes: (proxyRes, req) => {
      logger.debug('Proxy response received', {
        method: req.method,
        path: req.path,
        statusCode: proxyRes.statusCode,
      });
      if (config.onProxyRes) {
        config.onProxyRes(proxyRes as unknown as Response, req, {} as Response);
      }
    },
    onError: (err, req, res) => {
      logger.error('Proxy error', {
        error: err.message,
        method: req.method,
        path: req.path,
        target: config.target,
      });
      
      if (!res.headersSent) {
        res.status(502).json({
          success: false,
          error: {
            message: 'Service unavailable',
            code: 'SERVICE_UNAVAILABLE',
          },
        });
      }
      
      if (config.onError) {
        config.onError(err, req, res);
      }
    },
    logLevel: 'silent', // We handle logging ourselves
  };

  return createProxyMiddleware(proxyOptions);
};

