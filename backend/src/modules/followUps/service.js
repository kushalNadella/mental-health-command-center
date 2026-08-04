import { getSupabaseClient, isSupabaseConfigured } from '../../config/supabase.js';
import crypto from 'crypto';
import { getAppointmentById } from '../appointments/appointment.service.js';

// In-memory fallback store
const memoryFollowUps = [
  {
    followup_id: 'fu111111-1111-1111-1111-111111111111',
    appointment_id: 'b1111111-1111-1111-1111-111111111111',
    followup_date: '2026-08-24',
    reason: 'Routine 2-week medication response and side-effect review consultation.',
    status: 'Scheduled',
    patient_name: 'Robert Chen',
    doctor_name: 'Dr. Marcus Vance',
    doctor_specialization: 'Clinical Psychiatry',
    is_deleted: false,
    deleted_at: null,
    created_at: new Date('2026-08-01T11:30:00Z').toISOString(),
    updated_at: new Date('2026-08-01T11:30:00Z').toISOString()
  }
];

export const resolveFollowUpRelations = async (item) => {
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
      console.warn('[FollowUps Service] Could not resolve appointment relations:', e.message);
    }
  }

  return {
    ...item,
    patient_name: patientName || 'Unknown Patient',
    doctor_name: doctorName || 'Unknown Doctor',
    doctor_specialization: doctorSpec || 'General'
  };
};

export const getFollowUps = async ({ page = 1, limit = 10, search = '', sortBy = 'created_at', sortOrder = 'desc', status = '' }) => {
  const pageNum = parseInt(page, 10) || 1;
  const limitNum = parseInt(limit, 10) || 10;
  const offset = (pageNum - 1) * limitNum;

  if (isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseClient();
      let query = supabase
        .from('follow_ups')
        .select('*', { count: 'exact' })
        .eq('is_deleted', false);

      if (status) query = query.eq('status', status);

      if (search) {
        query = query.or(`reason.ilike.%${search}%,status.ilike.%${search}%`);
      }

      query = query.order(sortBy, { ascending: sortOrder.toLowerCase() === 'asc' });
      query = query.range(offset, offset + limitNum - 1);

      const { data, count, error } = await query;
      if (error) throw error;

      const formatted = await Promise.all((data || []).map(fu => resolveFollowUpRelations(fu)));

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
      console.warn('[FollowUps Service] Supabase query fallback:', err.message);
    }
  }

  let filtered = memoryFollowUps.filter(fu => !fu.is_deleted);
  if (status) filtered = filtered.filter(fu => fu.status === status);

  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(fu =>
      fu.reason.toLowerCase().includes(q) ||
      fu.status.toLowerCase().includes(q)
    );
  }

  const paginated = filtered.slice(offset, offset + limitNum);
  const resolved = await Promise.all(paginated.map(fu => resolveFollowUpRelations(fu)));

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

export const getFollowUpById = async (id) => {
  const item = memoryFollowUps.find(fu => fu.followup_id === id && !fu.is_deleted);
  if (!item) {
    const err = new Error('Follow-up record not found');
    err.statusCode = 404;
    throw err;
  }
  return await resolveFollowUpRelations(item);
};

export const createFollowUp = async (data, userId = null) => {
  const { appointment_id } = data;

  const appt = await getAppointmentById(appointment_id);
  if (!appt) {
    const err = new Error('Follow-up cannot be created: Specified appointment does not exist.');
    err.statusCode = 400;
    throw err;
  }

  const newRecord = {
    followup_id: crypto.randomUUID(),
    status: 'Scheduled',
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
      const { data: created, error } = await supabase.from('follow_ups').insert([newRecord]).select().single();
      if (error) throw error;
    } catch (err) {
      console.warn('[FollowUps Service] Supabase insert fallback:', err.message);
    }
  }

  const resolved = await resolveFollowUpRelations(newRecord);
  memoryFollowUps.unshift(resolved);
  return resolved;
};

export const updateFollowUp = async (id, patchData, userId = null) => {
  const existing = memoryFollowUps.find(fu => fu.followup_id === id && !fu.is_deleted);
  if (!existing) {
    const err = new Error('Follow-up record not found for update');
    err.statusCode = 404;
    throw err;
  }

  const patch = {
    ...patchData,
    updated_at: new Date().toISOString(),
    updated_by: userId
  };

  const index = memoryFollowUps.indexOf(existing);
  memoryFollowUps[index] = { ...existing, ...patch };
  return await resolveFollowUpRelations(memoryFollowUps[index]);
};

export const softDeleteFollowUp = async (id, userId = null) => {
  const existing = memoryFollowUps.find(fu => fu.followup_id === id && !fu.is_deleted);
  if (!existing) {
    const err = new Error('Follow-up record not found');
    err.statusCode = 404;
    throw err;
  }

  existing.is_deleted = true;
  existing.deleted_at = new Date().toISOString();
  existing.updated_at = new Date().toISOString();
  existing.updated_by = userId;

  return { success: true, message: 'Follow-up soft-deleted successfully' };
};
