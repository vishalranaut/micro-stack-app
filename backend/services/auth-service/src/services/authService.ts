/**
 * Authentication service - Business logic layer
 */

import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { UserRepository, CreateUserData, UserResponse } from '../repositories/userRepository';
import { AuthenticationError, ConflictError } from '../../../shared/utils/errors';
import { loadConfig } from '../../../shared/utils/config';
import { createLogger } from '../../../shared/utils/logger';
import { JwtPayload } from '../../../shared/types';

const config = loadConfig('auth-service');
const logger = createLogger('AuthService');

export interface RegisterData {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: UserResponse;
  token: string;
}

export class AuthService {
  private userRepository: UserRepository;

  constructor() {
    this.userRepository = new UserRepository();
  }

  /**
   * Register a new user
   */
  async register(data: RegisterData): Promise<AuthResponse> {
    // Check if email already exists
    const emailExists = await this.userRepository.emailExists(data.email);
    if (emailExists) {
      throw new ConflictError('Email already registered');
    }

    // Hash password
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(data.password, saltRounds);

    // Create user
    const userData: CreateUserData = {
      email: data.email,
      password: hashedPassword,
      firstName: data.firstName,
      lastName: data.lastName,
    };

    const user = await this.userRepository.create(userData);

    // Generate JWT token
    const token = this.generateToken(user.id, user.email);

    logger.info('User registered successfully', { userId: user.id, email: user.email });

    return {
      user,
      token,
    };
  }

  /**
   * Authenticate user and return token
   */
  async login(data: LoginData): Promise<AuthResponse> {
    // Find user by email
    const user = await this.userRepository.findByEmail(data.email);
    if (!user) {
      throw new AuthenticationError('Invalid email or password');
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(data.password, user.password);
    if (!isPasswordValid) {
      throw new AuthenticationError('Invalid email or password');
    }

    // Generate JWT token
    const token = this.generateToken(user.id, user.email);

    logger.info('User logged in successfully', { userId: user.id, email: user.email });

    return {
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
      token,
    };
  }

  /**
   * Verify JWT token and return payload
   */
  verifyToken(token: string): JwtPayload {
    try {
      const payload = jwt.verify(token, config.jwtSecret) as JwtPayload;
      return payload;
    } catch (error) {
      logger.warn('Token verification failed', { error });
      throw new AuthenticationError('Invalid or expired token');
    }
  }

  /**
   * Generate JWT token
   */
  private generateToken(userId: string, email: string): string {
    const payload: JwtPayload = {
      userId,
      email,
    };

    return jwt.sign(payload, config.jwtSecret, {
      expiresIn: config.jwtExpiresIn,
    });
  }
}

