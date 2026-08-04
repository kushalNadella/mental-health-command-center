import { Router } from 'express';
import { requireAuth } from '../auth/auth.middleware.js';
import {
  getAllFollowUps,
  getFollowUp,
  createFollowUpRecord,
  updateFollowUpRecord,
  deleteFollowUpRecord
} from './controller.js';

const router = Router();

router.use(requireAuth);

router.get('/', getAllFollowUps);
router.get('/:id', getFollowUp);
router.post('/', createFollowUpRecord);
router.put('/:id', updateFollowUpRecord);
router.delete('/:id', deleteFollowUpRecord);

export default router;
