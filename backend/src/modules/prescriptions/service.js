import { getSupabaseClient, isSupabaseConfigured } from '../../config/supabase.js';
import crypto from 'crypto';
import { getAppointmentById } from '../appointments/appointment.service.js';

// In-memory fallback store
const memoryPrescriptions = [
  {
    prescription_id: 'rx111111-1111-1111-1111-111111111111',
    appointment_id: 'b1111111-1111-1111-1111-111111111111',
    medicine_name: 'Sertraline HCl',
    dosage: '50mg',
    frequency: 'Once daily (morning)',
    duration: '30 days',
    instructions: 'Take with food. Do not stop abruptly without clinical consultation.',
    patient_name: 'Robert Chen',
    doctor_name: 'Dr. Marcus Vance',
    doctor_specialization: 'Clinical Psychiatry',
    is_deleted: false,
    deleted_at: null,
    created_at: new Date('2026-08-01T11:15:00Z').toISOString(),
    updated_at: new Date('2026-08-01T11:15:00Z').toISOString()
  }
];

export const resolvePrescriptionRelations = async (item) => {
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
      console.warn('[Prescriptions Service] Could not resolve appointment relations:', e.message);
    }
  }

  return {
    ...item,
    patient_name: patientName || 'Unknown Patient',
    doctor_name: doctorName || 'Unknown Doctor',
    doctor_specialization: doctorSpec || 'General'
  };
};

export const getPrescriptions = async ({ page = 1, limit = 10, search = '', sortBy = 'created_at', sortOrder = 'desc' }) => {
  const pageNum = parseInt(page, 10) || 1;
  const limitNum = parseInt(limit, 10) || 10;
  const offset = (pageNum - 1) * limitNum;

  if (isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseClient();
      let query = supabase
        .from('prescriptions')
        .select('*', { count: 'exact' })
        .eq('is_deleted', false);

      if (search) {
        query = query.or(`medicine_name.ilike.%${search}%,dosage.ilike.%${search}%,instructions.ilike.%${search}%`);
      }

      query = query.order(sortBy, { ascending: sortOrder.toLowerCase() === 'asc' });
      query = query.range(offset, offset + limitNum - 1);

      const { data, count, error } = await query;
      if (error) throw error;

      const formatted = await Promise.all((data || []).map(rx => resolvePrescriptionRelations(rx)));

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
      console.warn('[Prescriptions Service] Supabase query fallback:', err.message);
    }
  }

  let filtered = memoryPrescriptions.filter(rx => !rx.is_deleted);
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(rx =>
      rx.medicine_name.toLowerCase().includes(q) ||
      rx.dosage.toLowerCase().includes(q) ||
      (rx.instructions && rx.instructions.toLowerCase().includes(q))
    );
  }

  const paginated = filtered.slice(offset, offset + limitNum);
  const resolved = await Promise.all(paginated.map(rx => resolvePrescriptionRelations(rx)));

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

export const getPrescriptionById = async (id) => {
  const item = memoryPrescriptions.find(rx => rx.prescription_id === id && !rx.is_deleted);
  if (!item) {
    const err = new Error('Prescription not found');
    err.statusCode = 404;
    throw err;
  }
  return await resolvePrescriptionRelations(item);
};

export const createPrescription = async (data, userId = null) => {
  const { appointment_id } = data;

  const appt = await getAppointmentById(appointment_id);
  if (!appt) {
    const err = new Error('Prescription cannot be created: Specified appointment does not exist.');
    err.statusCode = 400;
    throw err;
  }

  const newRecord = {
    prescription_id: crypto.randomUUID(),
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
      const { data: created, error } = await supabase.from('prescriptions').insert([newRecord]).select().single();
      if (error) throw error;
    } catch (err) {
      console.warn('[Prescriptions Service] Supabase insert fallback:', err.message);
    }
  }

  const resolved = await resolvePrescriptionRelations(newRecord);
  memoryPrescriptions.unshift(resolved);
  return resolved;
};

export const updatePrescription = async (id, patchData, userId = null) => {
  const existing = memoryPrescriptions.find(rx => rx.prescription_id === id && !rx.is_deleted);
  if (!existing) {
    const err = new Error('Prescription not found for update');
    err.statusCode = 404;
    throw err;
  }

  const patch = {
    ...patchData,
    updated_at: new Date().toISOString(),
    updated_by: userId
  };

  const index = memoryPrescriptions.indexOf(existing);
  memoryPrescriptions[index] = { ...existing, ...patch };
  return await resolvePrescriptionRelations(memoryPrescriptions[index]);
};

export const softDeletePrescription = async (id, userId = null) => {
  const existing = memoryPrescriptions.find(rx => rx.prescription_id === id && !rx.is_deleted);
  if (!existing) {
    const err = new Error('Prescription not found');
    err.statusCode = 404;
    throw err;
  }

  existing.is_deleted = true;
  existing.deleted_at = new Date().toISOString();
  existing.updated_at = new Date().toISOString();
  existing.updated_by = userId;

  return { success: true, message: 'Prescription soft-deleted successfully' };
};
