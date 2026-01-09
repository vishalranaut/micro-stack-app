/**
 * Profile service - Business logic layer
 */

import { ProfileRepository, UpdateProfileData, ProfileResponse } from '../repositories/profileRepository';
import { createLogger } from '../../../shared/utils/logger';

const logger = createLogger('ProfileService');

export class ProfileService {
  private profileRepository: ProfileRepository;

  constructor() {
    this.profileRepository = new ProfileRepository();
  }

  /**
   * Get user profile (create if doesn't exist)
   */
  async getProfile(userId: string): Promise<ProfileResponse> {
    logger.info('Getting profile', { userId });
    return await this.profileRepository.getOrCreate(userId);
  }

  /**
   * Update user profile
   */
  async updateProfile(userId: string, data: UpdateProfileData): Promise<ProfileResponse> {
    logger.info('Updating profile', { userId });
    return await this.profileRepository.update(userId, data);
  }

  /**
   * Get profile by ID
   */
  async getProfileById(profileId: string): Promise<ProfileResponse> {
    logger.info('Getting profile by ID', { profileId });
    const profile = await this.profileRepository.findById(profileId);
    return {
      id: profile.id,
      userId: profile.userId,
      bio: profile.bio,
      avatar: profile.avatar,
      phone: profile.phone,
      dateOfBirth: profile.dateOfBirth,
      address: profile.address,
      city: profile.city,
      country: profile.country,
      createdAt: profile.createdAt,
      updatedAt: profile.updatedAt,
    };
  }
}

