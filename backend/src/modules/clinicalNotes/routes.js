import { Router } from 'express';
import { requireAuth } from '../auth/auth.middleware.js';
import {
  getAllClinicalNotes,
  getClinicalNote,
  createClinicalNoteRecord,
  updateClinicalNoteRecord,
  deleteClinicalNoteRecord
} from './controller.js';

const router = Router();

router.use(requireAuth);

router.get('/', getAllClinicalNotes);
router.get('/:id', getClinicalNote);
router.post('/', createClinicalNoteRecord);
router.put('/:id', updateClinicalNoteRecord);
router.delete('/:id', deleteClinicalNoteRecord);

export default router;
