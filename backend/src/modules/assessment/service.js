import { getSupabaseClient, isSupabaseConfigured } from '../../config/supabase.js';
import crypto from 'crypto';
import { getAppointmentById, updateAppointment } from '../appointments/appointment.service.js';

// In-memory fallback store
const memoryAssessments = [
  {
    assessment_id: 'a1111111-1111-1111-1111-111111111111',
    appointment_id: 'b1111111-1111-1111-1111-111111111111',
    symptoms: 'Persistent anxiety, insomnia, racing thoughts',
    severity: 'Moderate',
    diagnosis: 'Generalized Anxiety Disorder (GAD)',
    assessment_date: '2026-08-10',
    patient_name: 'Robert Chen',
    doctor_name: 'Dr. Marcus Vance',
    doctor_specialization: 'Clinical Psychiatry',
    is_deleted: false,
    deleted_at: null,
    created_at: new Date('2026-08-01T10:00:00Z').toISOString(),
    updated_at: new Date('2026-08-01T10:00:00Z').toISOString()
  }
];

export const resolveAssessmentRelations = async (item) => {
  if (!item) return item;
  let patientName = item.patient_name;
  let doctorName = item.doctor_name;
  let doctorSpec = item.doctor_specialization;
  let apptDate = item.appointment_date;
  let apptTime = item.appointment_time;

  if ((!patientName || !doctorName) && item.appointment_id) {
    try {
      const appt = await getAppointmentById(item.appointment_id);
      if (appt) {
        patientName = appt.patient_name;
        doctorName = appt.doctor_name;
        doctorSpec = appt.doctor_specialization;
        apptDate = apptDate || appt.appointment_date;
        apptTime = apptTime || appt.appointment_time;
      }
    } catch (e) {
      console.warn('[Assessment Service] Could not resolve appointment relations:', e.message);
    }
  }

  return {
    ...item,
    patient_name: patientName || 'Unknown Patient',
    doctor_name: doctorName || 'Unknown Doctor',
    doctor_specialization: doctorSpec || 'General',
    appointment_date: apptDate || item.assessment_date,
    appointment_time: apptTime || ''
  };
};

export const getAssessments = async ({ page = 1, limit = 10, search = '', sortBy = 'created_at', sortOrder = 'desc' }) => {
  const pageNum = parseInt(page, 10) || 1;
  const limitNum = parseInt(limit, 10) || 10;
  const offset = (pageNum - 1) * limitNum;

  if (isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseClient();
      let query = supabase
        .from('assessments')
        .select(`
          *,
          appointments:appointment_id (
            appointment_date,
            appointment_time,
            patients:patient_id (full_name),
            doctors:doctor_id (full_name, specialization)
          )
        `, { count: 'exact' })
        .eq('is_deleted', false);

      if (search) {
        query = query.or(`diagnosis.ilike.%${search}%,symptoms.ilike.%${search}%,severity.ilike.%${search}%`);
      }

      query = query.order(sortBy, { ascending: sortOrder.toLowerCase() === 'asc' });
      query = query.range(offset, offset + limitNum - 1);

      const { data, count, error } = await query;
      if (error) throw error;

      const formatted = await Promise.all((data || []).map(a => resolveAssessmentRelations(a)));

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
      console.warn('[Assessment Service] Supabase query fallback:', err.message);
    }
  }

  let filtered = memoryAssessments.filter(a => !a.is_deleted);
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(a =>
      a.diagnosis.toLowerCase().includes(q) ||
      a.symptoms.toLowerCase().includes(q) ||
      a.severity.toLowerCase().includes(q)
    );
  }

  const paginated = filtered.slice(offset, offset + limitNum);
  const resolved = await Promise.all(paginated.map(a => resolveAssessmentRelations(a)));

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

export const getAssessmentById = async (id) => {
  const item = memoryAssessments.find(a => a.assessment_id === id && !a.is_deleted);
  if (!item) {
    const err = new Error('Assessment record not found');
    err.statusCode = 404;
    throw err;
  }
  return await resolveAssessmentRelations(item);
};

export const getAssessmentByAppointmentId = async (appointmentId) => {
  const item = memoryAssessments.find(a => a.appointment_id === appointmentId && !a.is_deleted);
  return item ? await resolveAssessmentRelations(item) : null;
};

export const createAssessment = async (data, userId = null) => {
  const { appointment_id } = data;

  // Prerequisite Rule 1: Appointment must exist
  const appt = await getAppointmentById(appointment_id);
  if (!appt) {
    const err = new Error('Assessment cannot be created: Specified appointment does not exist.');
    err.statusCode = 400;
    throw err;
  }

  const newRecord = {
    assessment_id: crypto.randomUUID(),
    assessment_date: new Date().toISOString().split('T')[0],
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
      const { data: created, error } = await supabase.from('assessments').insert([newRecord]).select().single();
      if (error) throw error;
    } catch (err) {
      console.warn('[Assessment Service] Supabase insert fallback:', err.message);
    }
  }

  const resolved = await resolveAssessmentRelations(newRecord);
  memoryAssessments.unshift(resolved);

  // Update appointment workflow status
  try {
    await updateAppointment(appointment_id, { consultation_status: 'Assessment Completed' }, userId);
  } catch (e) {
    console.warn('[Assessment Service] Failed to update appointment status:', e.message);
  }

  return resolved;
};

export const updateAssessment = async (id, patchData, userId = null) => {
  const existing = memoryAssessments.find(a => a.assessment_id === id && !a.is_deleted);
  if (!existing) {
    const err = new Error('Assessment record not found for update');
    err.statusCode = 404;
    throw err;
  }

  const patch = {
    ...patchData,
    updated_at: new Date().toISOString(),
    updated_by: userId
  };

  const index = memoryAssessments.indexOf(existing);
  memoryAssessments[index] = { ...existing, ...patch };
  return await resolveAssessmentRelations(memoryAssessments[index]);
};

export const softDeleteAssessment = async (id, userId = null) => {
  const existing = memoryAssessments.find(a => a.assessment_id === id && !a.is_deleted);
  if (!existing) {
    const err = new Error('Assessment record not found');
    err.statusCode = 404;
    throw err;
  }

  existing.is_deleted = true;
  existing.deleted_at = new Date().toISOString();
  existing.updated_at = new Date().toISOString();
  existing.updated_by = userId;

  return { success: true, message: 'Assessment record soft-deleted successfully' };
};
