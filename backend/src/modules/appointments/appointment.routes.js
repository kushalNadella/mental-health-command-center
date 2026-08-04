import { Router } from 'express';
import { requireAuth } from '../auth/auth.middleware.js';
import {
  getAllAppointments,
  getAppointment,
  createAppointmentRecord,
  updateAppointmentRecord,
  deleteAppointmentRecord
} from './appointment.controller.js';

const router = Router();

// Apply auth middleware to all appointment CRUD endpoints
router.use(requireAuth);

router.get('/', getAllAppointments);
router.get('/:id', getAppointment);
router.post('/', createAppointmentRecord);
router.put('/:id', updateAppointmentRecord);
router.delete('/:id', deleteAppointmentRecord);

export default router;
