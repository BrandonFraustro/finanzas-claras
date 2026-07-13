import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { config } from './config/env';
import { errorHandler } from './middleware/errorHandler';
import { apiLimiter } from './middleware/rateLimiter';
import authRoutes from './routes/auth';
import transactionsRoutes from './routes/transactions';
import budgetsRoutes from './routes/budgets';
import paymentsRoutes from './routes/payments';
import reportsRoutes from './routes/reports';
import settingsRoutes from './routes/settings';

const app = express();

app.use(helmet());
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(morgan('dev'));
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/auth', authRoutes);
app.use('/api/transactions', apiLimiter, transactionsRoutes);
app.use('/api/budgets', apiLimiter, budgetsRoutes);
app.use('/api/payments', apiLimiter, paymentsRoutes);
app.use('/api/reports', apiLimiter, reportsRoutes);
app.use('/api/settings', apiLimiter, settingsRoutes);

app.use(errorHandler);

app.listen(config.port, () => {
  console.log(`Server running on http://localhost:${config.port}`);
});

export default app;
