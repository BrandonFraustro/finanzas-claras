import { Router } from 'express';
import { reportsController } from '../controllers/reports.controller';
import { authenticate } from '../middleware/auth';

const router = Router();

router.use(authenticate);

router.get('/summary', reportsController.getSummary);
router.get('/monthly', reportsController.getMonthlyComparison);
router.get('/distribution', reportsController.getDistribution);
router.get('/top-categories', reportsController.getTopCategories);

export default router;
