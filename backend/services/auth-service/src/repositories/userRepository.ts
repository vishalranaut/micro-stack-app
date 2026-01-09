/**
 * User repository - Data access layer
 */

import User from '../database/models/User';
import { NotFoundError } from '../../../shared/utils/errors';
import { createLogger } from '../../../shared/utils/logger';

const logger = createLogger('UserRepository');

export interface CreateUserData {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
}

export interface UserResponse {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  createdAt: Date;
  updatedAt: Date;
}

export class UserRepository {
  /**
   * Create a new user
   */
  async create(data: CreateUserData): Promise<UserResponse> {
    try {
      const user = await User.create(data);
      logger.info('User created', { userId: user.id, email: user.email });
      return this.toResponse(user);
    } catch (error) {
      logger.error('Failed to create user', { error, email: data.email });
      throw error;
    }
  }

  /**
   * Find user by email
   */
  async findByEmail(email: string): Promise<User | null> {
    try {
      return await User.findOne({ where: { email } });
    } catch (error) {
      logger.error('Failed to find user by email', { error, email });
      throw error;
    }
  }

  /**
   * Find user by ID
   */
  async findById(id: string): Promise<User> {
    try {
      const user = await User.findByPk(id);
      if (!user) {
        throw new NotFoundError('User');
      }
      return user;
    } catch (error) {
      logger.error('Failed to find user by ID', { error, userId: id });
      throw error;
    }
  }

  /**
   * Check if email exists
   */
  async emailExists(email: string): Promise<boolean> {
    try {
      const count = await User.count({ where: { email } });
      return count > 0;
    } catch (error) {
      logger.error('Failed to check email existence', { error, email });
      throw error;
    }
  }

  /**
   * Convert User model to response DTO
   */
  private toResponse(user: User): UserResponse {
    return {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}

