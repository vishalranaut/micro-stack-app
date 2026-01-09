/**
 * Request validation schemas using Zod
 */

import { z } from 'zod';

export const updateProfileSchema = z.object({
  body: z.object({
    bio: z.string().optional(),
    avatar: z.string().url('Invalid URL format').optional().or(z.literal('')),
    phone: z.string().optional(),
    dateOfBirth: z.string().datetime().optional().or(z.literal('')),
    address: z.string().optional(),
    city: z.string().optional(),
    country: z.string().optional(),
  }),
});

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>['body'];

