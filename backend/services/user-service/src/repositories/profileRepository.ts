/**
 * Profile repository - Data access layer
 */

import Profile from '../database/models/Profile';
import { NotFoundError } from '../../../shared/utils/errors';
import { createLogger } from '../../../shared/utils/logger';

const logger = createLogger('ProfileRepository');

export interface CreateProfileData {
  userId: string;
  bio?: string;
  avatar?: string;
  phone?: string;
  dateOfBirth?: Date;
  address?: string;
  city?: string;
  country?: string;
}

export interface UpdateProfileData {
  bio?: string;
  avatar?: string;
  phone?: string;
  dateOfBirth?: Date;
  address?: string;
  city?: string;
  country?: string;
}

export interface ProfileResponse {
  id: string;
  userId: string;
  bio?: string;
  avatar?: string;
  phone?: string;
  dateOfBirth?: Date;
  address?: string;
  city?: string;
  country?: string;
  createdAt: Date;
  updatedAt: Date;
}

export class ProfileRepository {
  /**
   * Create a new profile
   */
  async create(data: CreateProfileData): Promise<ProfileResponse> {
    try {
      const profile = await Profile.create(data);
      logger.info('Profile created', { profileId: profile.id, userId: profile.userId });
      return this.toResponse(profile);
    } catch (error) {
      logger.error('Failed to create profile', { error, userId: data.userId });
      throw error;
    }
  }

  /**
   * Find profile by user ID
   */
  async findByUserId(userId: string): Promise<Profile | null> {
    try {
      return await Profile.findOne({ where: { userId } });
    } catch (error) {
      logger.error('Failed to find profile by userId', { error, userId });
      throw error;
    }
  }

  /**
   * Get or create profile for user
   */
  async getOrCreate(userId: string): Promise<ProfileResponse> {
    try {
      let profile = await this.findByUserId(userId);
      
      if (!profile) {
        profile = await Profile.create({ userId });
        logger.info('Profile auto-created', { profileId: profile.id, userId });
      }

      return this.toResponse(profile);
    } catch (error) {
      logger.error('Failed to get or create profile', { error, userId });
      throw error;
    }
  }

  /**
   * Update profile
   */
  async update(userId: string, data: UpdateProfileData): Promise<ProfileResponse> {
    try {
      const profile = await this.findByUserId(userId);
      if (!profile) {
        throw new NotFoundError('Profile');
      }

      await profile.update(data);
      logger.info('Profile updated', { profileId: profile.id, userId });

      return this.toResponse(profile);
    } catch (error) {
      logger.error('Failed to update profile', { error, userId });
      throw error;
    }
  }

  /**
   * Find profile by ID
   */
  async findById(id: string): Promise<Profile> {
    try {
      const profile = await Profile.findByPk(id);
      if (!profile) {
        throw new NotFoundError('Profile');
      }
      return profile;
    } catch (error) {
      logger.error('Failed to find profile by ID', { error, profileId: id });
      throw error;
    }
  }

  /**
   * Convert Profile model to response DTO
   */
  private toResponse(profile: Profile): ProfileResponse {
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

