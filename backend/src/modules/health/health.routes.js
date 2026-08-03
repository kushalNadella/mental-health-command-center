import { Router } from 'express';
import { getHealthStatus } from './health.controller.js';

const router = Router();

// GET /api/health
router.get('/health', getHealthStatus);

export default router;
