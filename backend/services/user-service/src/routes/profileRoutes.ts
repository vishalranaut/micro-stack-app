/**
 * Profile routes
 */

import { Router } from 'express';
import { ProfileController } from '../controllers/profileController';
import { authenticate } from '../middleware/auth';
import { validate } from '../middleware/validation';
import { updateProfileSchema } from '../validators/profileValidator';

const router = Router();
const profileController = new ProfileController();

// Protected routes
router.get('/profile', authenticate, profileController.getProfile);
router.put('/profile', authenticate, validate(updateProfileSchema), profileController.updateProfile);
router.get('/:id', authenticate, profileController.getProfileById);

export default router;

