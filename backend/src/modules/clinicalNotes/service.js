import { getSupabaseClient, isSupabaseConfigured } from '../../config/supabase.js';
import crypto from 'crypto';
import { getAppointmentById, updateAppointment } from '../appointments/appointment.service.js';
import { getAssessmentByAppointmentId } from '../assessment/service.js';

// In-memory fallback store
const memoryClinicalNotes = [
  {
    note_id: 'n1111111-1111-1111-1111-111111111111',
    appointment_id: 'b1111111-1111-1111-1111-111111111111',
    observations: 'Patient exhibits motor restlessness and hyper-vigilance during interview.',
    recommendations: 'Initiate weekly CBT sessions and recommend sleep hygiene practices.',
    consultation_notes: 'Initial clinical consultation completed satisfactorily.',
    patient_name: 'Robert Chen',
    doctor_name: 'Dr. Marcus Vance',
    doctor_specialization: 'Clinical Psychiatry',
    is_deleted: false,
    deleted_at: null,
    created_at: new Date('2026-08-01T10:30:00Z').toISOString(),
    updated_at: new Date('2026-08-01T10:30:00Z').toISOString()
  }
];

export const resolveClinicalNotesRelations = async (item) => {
  if (!item) return item;
  let patientName = item.patient_name;
  let doctorName = item.doctor_name;
  let doctorSpec = item.doctor_specialization;

  if ((!patientName || !doctorName) && item.appointment_id) {
    try {
      const appt = await getAppointmentById(item.appointment_id);
      if (appt) {
        patientName = appt.patient_name;
        doctorName = appt.doctor_name;
        doctorSpec = appt.doctor_specialization;
      }
    } catch (e) {
      console.warn('[ClinicalNotes Service] Could not resolve appointment relations:', e.message);
    }
  }

  return {
    ...item,
    patient_name: patientName || 'Unknown Patient',
    doctor_name: doctorName || 'Unknown Doctor',
    doctor_specialization: doctorSpec || 'General'
  };
};

export const getClinicalNotes = async ({ page = 1, limit = 10, search = '', sortBy = 'created_at', sortOrder = 'desc' }) => {
  const pageNum = parseInt(page, 10) || 1;
  const limitNum = parseInt(limit, 10) || 10;
  const offset = (pageNum - 1) * limitNum;

  if (isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseClient();
      let query = supabase
        .from('clinical_notes')
        .select('*', { count: 'exact' })
        .eq('is_deleted', false);

      if (search) {
        query = query.or(`observations.ilike.%${search}%,recommendations.ilike.%${search}%,consultation_notes.ilike.%${search}%`);
      }

      query = query.order(sortBy, { ascending: sortOrder.toLowerCase() === 'asc' });
      query = query.range(offset, offset + limitNum - 1);

      const { data, count, error } = await query;
      if (error) throw error;

      const formatted = await Promise.all((data || []).map(n => resolveClinicalNotesRelations(n)));

      return {
        data: formatted,
        pagination: {
          total: count || 0,
          page: pageNum,
          limit: limitNum,
          totalPages: Math.ceil((count || 0) / limitNum)
        }
      };
    } catch (err) {
      console.warn('[ClinicalNotes Service] Supabase query fallback:', err.message);
    }
  }

  let filtered = memoryClinicalNotes.filter(n => !n.is_deleted);
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(n =>
      n.observations.toLowerCase().includes(q) ||
      n.recommendations.toLowerCase().includes(q) ||
      n.consultation_notes.toLowerCase().includes(q)
    );
  }

  const paginated = filtered.slice(offset, offset + limitNum);
  const resolved = await Promise.all(paginated.map(n => resolveClinicalNotesRelations(n)));

  return {
    data: resolved,
    pagination: {
      total: filtered.length,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(filtered.length / limitNum)
    }
  };
};

export const getClinicalNoteById = async (id) => {
  const item = memoryClinicalNotes.find(n => n.note_id === id && !n.is_deleted);
  if (!item) {
    const err = new Error('Clinical note not found');
    err.statusCode = 404;
    throw err;
  }
  return await resolveClinicalNotesRelations(item);
};

export const getClinicalNotesByAppointmentId = async (appointmentId) => {
  const item = memoryClinicalNotes.find(n => n.appointment_id === appointmentId && !n.is_deleted);
  return item ? await resolveClinicalNotesRelations(item) : null;
};

export const createClinicalNote = async (data, userId = null) => {
  const { appointment_id } = data;

  // Prerequisite Rule 2: Assessment MUST exist before Clinical Notes can be created!
  const assessment = await getAssessmentByAppointmentId(appointment_id);
  if (!assessment) {
    const err = new Error('Clinical Notes cannot be created: An Assessment must be completed for this appointment first.');
    err.statusCode = 400;
    throw err;
  }

  const newRecord = {
    note_id: crypto.randomUUID(),
    ...data,
    is_deleted: false,
    deleted_at: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    created_by: userId
  };

  if (isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseClient();
      const { data: created, error } = await supabase.from('clinical_notes').insert([newRecord]).select().single();
      if (error) throw error;
    } catch (err) {
      console.warn('[ClinicalNotes Service] Supabase insert fallback:', err.message);
    }
  }

  const resolved = await resolveClinicalNotesRelations(newRecord);
  memoryClinicalNotes.unshift(resolved);

  // Update appointment workflow status
  try {
    await updateAppointment(appointment_id, { consultation_status: 'Clinical Notes Completed' }, userId);
  } catch (e) {
    console.warn('[ClinicalNotes Service] Failed to update appointment status:', e.message);
  }

  return resolved;
};

export const updateClinicalNote = async (id, patchData, userId = null) => {
  const existing = memoryClinicalNotes.find(n => n.note_id === id && !n.is_deleted);
  if (!existing) {
    const err = new Error('Clinical note not found for update');
    err.statusCode = 404;
    throw err;
  }

  const patch = {
    ...patchData,
    updated_at: new Date().toISOString(),
    updated_by: userId
  };

  const index = memoryClinicalNotes.indexOf(existing);
  memoryClinicalNotes[index] = { ...existing, ...patch };
  return await resolveClinicalNotesRelations(memoryClinicalNotes[index]);
};

export const softDeleteClinicalNote = async (id, userId = null) => {
  const existing = memoryClinicalNotes.find(n => n.note_id === id && !n.is_deleted);
  if (!existing) {
    const err = new Error('Clinical note not found');
    err.statusCode = 404;
    throw err;
  }

  existing.is_deleted = true;
  existing.deleted_at = new Date().toISOString();
  existing.updated_at = new Date().toISOString();
  existing.updated_by = userId;

  return { success: true, message: 'Clinical note soft-deleted successfully' };
};
