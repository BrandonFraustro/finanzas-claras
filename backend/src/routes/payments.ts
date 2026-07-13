import { Router } from 'express';
import { paymentsController } from '../controllers/payments.controller';
import { authenticate } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { createPaymentSchema, updatePaymentSchema } from '../utils/validation';

const router = Router();

router.use(authenticate);

router.get('/', paymentsController.getAll);
router.get('/upcoming', paymentsController.getUpcoming);
router.get('/monthly-summary', paymentsController.getMonthlySummary);
router.get('/:id', paymentsController.getById);
router.post('/', validate(createPaymentSchema), paymentsController.create);
router.put('/:id', validate(updatePaymentSchema), paymentsController.update);
router.patch('/:id/pay', paymentsController.markAsPaid);
router.delete('/:id', paymentsController.delete);

export default router;
