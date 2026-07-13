import { Router } from 'express';
import { settingsController } from '../controllers/settings.controller';
import { authenticate } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { updateProfileSchema, changePasswordSchema, deleteAccountSchema } from '../utils/validation';

const router = Router();

router.use(authenticate);

router.get('/', settingsController.getProfile);
router.put('/', validate(updateProfileSchema), settingsController.updateProfile);
router.put('/password', validate(changePasswordSchema), settingsController.changePassword);
router.patch('/two-factor', settingsController.toggleTwoFactor);
router.delete('/', validate(deleteAccountSchema), settingsController.deleteAccount);

export default router;
