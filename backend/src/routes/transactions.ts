import { Router } from 'express';
import { transactionsController } from '../controllers/transactions.controller';
import { authenticate } from '../middleware/auth';
import { validate, validateQuery } from '../middleware/validate';
import {
  createTransactionSchema,
  updateTransactionSchema,
  transactionFiltersSchema,
} from '../utils/validation';

const router = Router();

router.use(authenticate);

router.get('/', validateQuery(transactionFiltersSchema), transactionsController.getAll);
router.get('/monthly-totals', transactionsController.getMonthlyTotals);
router.get('/weekly-expenses', transactionsController.getWeeklyExpenses);
router.get('/monthly-expenses', transactionsController.getMonthlyExpenses);
router.get('/category-distribution', transactionsController.getCategoryDistribution);
router.get('/:id', transactionsController.getById);
router.post('/', validate(createTransactionSchema), transactionsController.create);
router.put('/:id', validate(updateTransactionSchema), transactionsController.update);
router.delete('/:id', transactionsController.delete);

export default router;
