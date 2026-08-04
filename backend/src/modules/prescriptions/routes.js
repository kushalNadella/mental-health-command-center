import { Router } from 'express';
import { requireAuth } from '../auth/auth.middleware.js';
import {
  getAllPrescriptions,
  getPrescription,
  createPrescriptionRecord,
  updatePrescriptionRecord,
  deletePrescriptionRecord
} from './controller.js';

const router = Router();

router.use(requireAuth);

router.get('/', getAllPrescriptions);
router.get('/:id', getPrescription);
router.post('/', createPrescriptionRecord);
router.put('/:id', updatePrescriptionRecord);
router.delete('/:id', deletePrescriptionRecord);

export default router;
