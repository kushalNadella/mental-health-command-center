import { Router } from 'express';
import { requireAuth } from '../auth/auth.middleware.js';
import {
  trainModelController,
  predictNoShowController,
  getModelInfoController,
  getPredictionHistoryController
} from './prediction.controller.js';

const router = Router();

router.use(requireAuth);

router.post('/train', trainModelController);
router.post('/predict', predictNoShowController);
router.get('/model-info', getModelInfoController);
router.get('/history', getPredictionHistoryController);

export default router;
