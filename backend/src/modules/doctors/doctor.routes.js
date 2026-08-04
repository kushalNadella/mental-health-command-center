import { Router } from 'express';
import { requireAuth } from '../auth/auth.middleware.js';
import {
  getAllDoctors,
  getDoctor,
  createDoctorRecord,
  updateDoctorRecord,
  deleteDoctorRecord
} from './doctor.controller.js';

const router = Router();

// Apply auth middleware to all doctor CRUD endpoints
router.use(requireAuth);

router.get('/', getAllDoctors);
router.get('/:id', getDoctor);
router.post('/', createDoctorRecord);
router.put('/:id', updateDoctorRecord);
router.delete('/:id', deleteDoctorRecord);

export default router;
