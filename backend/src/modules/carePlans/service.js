import { getSupabaseClient, isSupabaseConfigured } from '../../config/supabase.js';
import crypto from 'crypto';
import { getAppointmentById, updateAppointment } from '../appointments/appointment.service.js';
import { getClinicalNotesByAppointmentId } from '../clinicalNotes/service.js';

// In-memory fallback store
const memoryCarePlans = [
  {
    care_plan_id: 'c1111111-1111-1111-1111-111111111111',
    appointment_id: 'b1111111-1111-1111-1111-111111111111',
    treatment_plan: '12-week Cognitive Behavioral Therapy regimen focusing on cognitive restructuring.',
    therapy_recommendation: 'Bi-weekly individual psychotherapy sessions.',
    lifestyle_recommendation: 'Daily 30-minute aerobic exercise and mindfulness meditation.',
    care_status: 'Active',
    patient_name: 'Robert Chen',
    doctor_name: 'Dr. Marcus Vance',
    doctor_specialization: 'Clinical Psychiatry',
    is_deleted: false,
    deleted_at: null,
    created_at: new Date('2026-08-01T11:00:00Z').toISOString(),
    updated_at: new Date('2026-08-01T11:00:00Z').toISOString()
  }
];

export const resolveCarePlanRelations = async (item) => {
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
      console.warn('[CarePlans Service] Could not resolve appointment relations:', e.message);
    }
  }

  return {
    ...item,
    patient_name: patientName || 'Unknown Patient',
    doctor_name: doctorName || 'Unknown Doctor',
    doctor_specialization: doctorSpec || 'General'
  };
};

export const getCarePlans = async ({ page = 1, limit = 10, search = '', sortBy = 'created_at', sortOrder = 'desc', status = '' }) => {
  const pageNum = parseInt(page, 10) || 1;
  const limitNum = parseInt(limit, 10) || 10;
  const offset = (pageNum - 1) * limitNum;

  if (isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseClient();
      let query = supabase
        .from('care_plans')
        .select('*', { count: 'exact' })
        .eq('is_deleted', false);

      if (status) query = query.eq('care_status', status);

      if (search) {
        query = query.or(`treatment_plan.ilike.%${search}%,therapy_recommendation.ilike.%${search}%,care_status.ilike.%${search}%`);
      }

      query = query.order(sortBy, { ascending: sortOrder.toLowerCase() === 'asc' });
      query = query.range(offset, offset + limitNum - 1);

      const { data, count, error } = await query;
      if (error) throw error;

      const formatted = await Promise.all((data || []).map(c => resolveCarePlanRelations(c)));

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
      console.warn('[CarePlans Service] Supabase query fallback:', err.message);
    }
  }

  let filtered = memoryCarePlans.filter(c => !c.is_deleted);
  if (status) filtered = filtered.filter(c => c.care_status === status);

  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(c =>
      c.treatment_plan.toLowerCase().includes(q) ||
      c.therapy_recommendation.toLowerCase().includes(q) ||
      c.care_status.toLowerCase().includes(q)
    );
  }

  const paginated = filtered.slice(offset, offset + limitNum);
  const resolved = await Promise.all(paginated.map(c => resolveCarePlanRelations(c)));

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

export const getCarePlanById = async (id) => {
  const item = memoryCarePlans.find(c => c.care_plan_id === id && !c.is_deleted);
  if (!item) {
    const err = new Error('Care plan not found');
    err.statusCode = 404;
    throw err;
  }
  return await resolveCarePlanRelations(item);
};

export const createCarePlan = async (data, userId = null) => {
  const { appointment_id } = data;

  // Prerequisite Rule 3: Clinical Notes MUST exist before Care Plan can be created!
  const clinicalNote = await getClinicalNotesByAppointmentId(appointment_id);
  if (!clinicalNote) {
    const err = new Error('Care Plan cannot be created: Clinical Notes must be recorded for this appointment first.');
    err.statusCode = 400;
    throw err;
  }

  const newRecord = {
    care_plan_id: crypto.randomUUID(),
    care_status: 'Active',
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
      const { data: created, error } = await supabase.from('care_plans').insert([newRecord]).select().single();
      if (error) throw error;
    } catch (err) {
      console.warn('[CarePlans Service] Supabase insert fallback:', err.message);
    }
  }

  const resolved = await resolveCarePlanRelations(newRecord);
  memoryCarePlans.unshift(resolved);

  // Update appointment workflow status
  try {
    await updateAppointment(appointment_id, { consultation_status: 'Care Plan Completed' }, userId);
  } catch (e) {
    console.warn('[CarePlans Service] Failed to update appointment status:', e.message);
  }

  return resolved;
};

export const updateCarePlan = async (id, patchData, userId = null) => {
  const existing = memoryCarePlans.find(c => c.care_plan_id === id && !c.is_deleted);
  if (!existing) {
    const err = new Error('Care plan not found for update');
    err.statusCode = 404;
    throw err;
  }

  const patch = {
    ...patchData,
    updated_at: new Date().toISOString(),
    updated_by: userId
  };

  const index = memoryCarePlans.indexOf(existing);
  memoryCarePlans[index] = { ...existing, ...patch };
  return await resolveCarePlanRelations(memoryCarePlans[index]);
};

export const softDeleteCarePlan = async (id, userId = null) => {
  const existing = memoryCarePlans.find(c => c.care_plan_id === id && !c.is_deleted);
  if (!existing) {
    const err = new Error('Care plan not found');
    err.statusCode = 404;
    throw err;
  }

  existing.is_deleted = true;
  existing.deleted_at = new Date().toISOString();
  existing.updated_at = new Date().toISOString();
  existing.updated_by = userId;

  return { success: true, message: 'Care plan soft-deleted successfully' };
};
