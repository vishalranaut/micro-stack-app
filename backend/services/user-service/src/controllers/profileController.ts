/**
 * Profile controller - Request/Response handling
 */

import { Response } from 'express';
import { ProfileService } from '../services/profileService';
import { asyncHandler } from '../../../shared/utils/errorHandler';
import { ApiResponse } from '../../../shared/types';
import { AuthenticatedRequest } from '../middleware/auth';

export class ProfileController {
  private profileService: ProfileService;

  constructor() {
    this.profileService = new ProfileService();
  }

  /**
   * Get current user profile
   * GET /profile
   */
  getProfile = asyncHandler(async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    if (!req.user) {
      res.status(401).json({
        success: false,
        error: { message: 'Unauthorized', code: 'AUTHENTICATION_ERROR' },
      });
      return;
    }

    const profile = await this.profileService.getProfile(req.user.userId);
    
    const response: ApiResponse = {
      success: true,
      data: profile,
    };

    res.status(200).json(response);
  });

  /**
   * Update current user profile
   * PUT /profile
   */
  updateProfile = asyncHandler(async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    if (!req.user) {
      res.status(401).json({
        success: false,
        error: { message: 'Unauthorized', code: 'AUTHENTICATION_ERROR' },
      });
      return;
    }

    const profile = await this.profileService.updateProfile(req.user.userId, req.body);
    
    const response: ApiResponse = {
      success: true,
      data: profile,
    };

    res.status(200).json(response);
  });

  /**
   * Get profile by ID
   * GET /:id
   */
  getProfileById = asyncHandler(async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    const { id } = req.params;
    const profile = await this.profileService.getProfileById(id);
    
    const response: ApiResponse = {
      success: true,
      data: profile,
    };

    res.status(200).json(response);
  });
}

