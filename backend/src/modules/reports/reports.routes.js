import { Router } from 'express';
import { requireAuth } from '../auth/auth.middleware.js';
import {
  getReportsDashboardController,
  getClinicalReportsController,
  getOperationsReportsController,
  getExecutiveReportController,
  getReportsExportController
} from './reports.controller.js';

const router = Router();

router.use(requireAuth);

router.get('/dashboard', getReportsDashboardController);
router.get('/clinical', getClinicalReportsController);
router.get('/operations', getOperationsReportsController);
router.get('/executive', getExecutiveReportController);
router.get('/export', getReportsExportController);

export default router;
