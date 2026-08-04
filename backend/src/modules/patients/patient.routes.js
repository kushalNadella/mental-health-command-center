import { Router } from 'express';
import { requireAuth } from '../auth/auth.middleware.js';
import {
  getAllPatients,
  getPatient,
  createPatientRecord,
  updatePatientRecord,
  deletePatientRecord
} from './patient.controller.js';

const router = Router();

// Apply auth middleware to all patient CRUD endpoints
router.use(requireAuth);

router.get('/', getAllPatients);
router.get('/:id', getPatient);
router.post('/', createPatientRecord);
router.put('/:id', updatePatientRecord);
router.delete('/:id', deletePatientRecord);

export default router;
