import { Router } from 'express';
import { requireAuth } from '../auth/auth.middleware.js';
import {
  getAnalyticsDashboardController,
  getRiskDistributionController,
  getTrendsController,
  getAIInsightsController,
  getAnalyticsReportController
} from './analytics.controller.js';

const router = Router();

router.use(requireAuth);

router.get('/dashboard', getAnalyticsDashboardController);
router.get('/risk-distribution', getRiskDistributionController);
router.get('/trends', getTrendsController);
router.get('/insights', getAIInsightsController);
router.get('/report', getAnalyticsReportController);

export default router;
