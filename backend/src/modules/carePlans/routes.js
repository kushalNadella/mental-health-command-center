import { Router } from 'express';
import { requireAuth } from '../auth/auth.middleware.js';
import {
  getAllCarePlans,
  getCarePlan,
  createCarePlanRecord,
  updateCarePlanRecord,
  deleteCarePlanRecord
} from './controller.js';

const router = Router();

router.use(requireAuth);

router.get('/', getAllCarePlans);
router.get('/:id', getCarePlan);
router.post('/', createCarePlanRecord);
router.put('/:id', updateCarePlanRecord);
router.delete('/:id', deleteCarePlanRecord);

export default router;
