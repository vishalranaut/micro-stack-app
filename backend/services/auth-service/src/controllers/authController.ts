/**
 * Authentication controller - Request/Response handling
 */

import { Request, Response } from 'express';
import { AuthService } from '../services/authService';
import { asyncHandler } from '../../../shared/utils/errorHandler';
import { ApiResponse } from '../../../shared/types';

export class AuthController {
  private authService: AuthService;

  constructor() {
    this.authService = new AuthService();
  }

  /**
   * Register a new user
   * POST /register
   */
  register = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const result = await this.authService.register(req.body);
    
    const response: ApiResponse = {
      success: true,
      data: result,
    };

    res.status(201).json(response);
  });

  /**
   * Login user
   * POST /login
   */
  login = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const result = await this.authService.login(req.body);
    
    const response: ApiResponse = {
      success: true,
      data: result,
    };

    res.status(200).json(response);
  });

  /**
   * Verify token
   * POST /verify
   */
  verify = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const token = req.headers.authorization?.replace('Bearer ', '');
    
    if (!token) {
      res.status(401).json({
        success: false,
        error: { message: 'Token required', code: 'AUTHENTICATION_ERROR' },
      });
      return;
    }

    const payload = this.authService.verifyToken(token);
    
    const response: ApiResponse = {
      success: true,
      data: payload,
    };

    res.status(200).json(response);
  });
}

