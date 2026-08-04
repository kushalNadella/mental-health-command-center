import { Router } from 'express';
import { requireAuth } from '../auth/auth.middleware.js';
import {
  getDashboardMetrics,
  getPatientProfileDetails,
  getPatientTimelineEvents,
  getConsultationSummaryReport,
  getWorkflowProgressInfo
} from './workflow.controller.js';

const router = Router();

router.use(requireAuth);

router.get('/dashboard', getDashboardMetrics);
router.get('/patient/:patientId', getPatientProfileDetails);
router.get('/timeline/:patientId', getPatientTimelineEvents);
router.get('/summary/:appointmentId', getConsultationSummaryReport);
router.get('/progress/:appointmentId', getWorkflowProgressInfo);

export default router;
