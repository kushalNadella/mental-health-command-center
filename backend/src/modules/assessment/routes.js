import { Router } from 'express';
import { requireAuth } from '../auth/auth.middleware.js';
import {
  getAllAssessments,
  getAssessment,
  createAssessmentRecord,
  updateAssessmentRecord,
  deleteAssessmentRecord
} from './controller.js';

const router = Router();

router.use(requireAuth);

router.get('/', getAllAssessments);
router.get('/:id', getAssessment);
router.post('/', createAssessmentRecord);
router.put('/:id', updateAssessmentRecord);
router.delete('/:id', deleteAssessmentRecord);

export default router;
