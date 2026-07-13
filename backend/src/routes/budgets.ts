import { Router } from 'express';
import { budgetsController } from '../controllers/budgets.controller';
import { authenticate } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { createBudgetSchema } from '../utils/validation';

const router = Router();

router.use(authenticate);

router.get('/', budgetsController.getAll);
router.post('/', validate(createBudgetSchema), budgetsController.create);
router.delete('/:id', budgetsController.delete);

export default router;
