import { getSupabaseClient, isSupabaseConfigured } from '../../config/supabase.js';
import crypto from 'crypto';

// In-memory fallback store for local testing when Supabase keys are not set
const memoryPatients = [
  {
    patient_id: 'p1111111-1111-1111-1111-111111111111',
    full_name: 'Robert Chen',
    date_of_birth: '1988-04-12',
    gender: 'Male',
    phone_number: '+1-555-0201',
    email: 'robert.chen@example.com',
    address: '742 Evergreen Terrace, Springfield',
    emergency_contact: 'Linda Chen (Spouse) - +1-555-0991',
    is_deleted: false,
    deleted_at: null,
    created_at: new Date('2026-08-01T10:00:00Z').toISOString(),
    updated_at: new Date('2026-08-01T10:00:00Z').toISOString()
  },
  {
    patient_id: 'p2222222-2222-2222-2222-222222222222',
    full_name: 'Amanda Miller',
    date_of_birth: '1995-09-23',
    gender: 'Female',
    phone_number: '+1-555-0202',
    email: 'amanda.m@example.com',
    address: '124 Conch Street, Bikini Bottom',
    emergency_contact: 'David Miller (Father) - +1-555-0992',
    is_deleted: false,
    deleted_at: null,
    created_at: new Date('2026-08-02T11:00:00Z').toISOString(),
    updated_at: new Date('2026-08-02T11:00:00Z').toISOString()
  }
];

export const getPatients = async ({ page = 1, limit = 10, search = '', sortBy = 'created_at', sortOrder = 'desc' }) => {
  const pageNum = parseInt(page, 10) || 1;
  const limitNum = parseInt(limit, 10) || 10;
  const offset = (pageNum - 1) * limitNum;

  if (isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseClient();
      let query = supabase.from('patients').select('*', { count: 'exact' }).eq('is_deleted', false);

      if (search) {
        query = query.or(`full_name.ilike.%${search}%,email.ilike.%${search}%,phone_number.ilike.%${search}%`);
      }

      query = query.order(sortBy, { ascending: sortOrder.toLowerCase() === 'asc' });
      query = query.range(offset, offset + limitNum - 1);

      const { data, count, error } = await query;
      if (error) throw error;

      return {
        data: data || [],
        pagination: {
          total: count || 0,
          page: pageNum,
          limit: limitNum,
          totalPages: Math.ceil((count || 0) / limitNum)
        }
      };
    } catch (err) {
      console.warn('[Patients Service] Supabase query failed, falling back:', err.message);
    }
  }

  // Fallback memory filtering
  let filtered = memoryPatients.filter(p => !p.is_deleted);
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(p =>
      p.full_name.toLowerCase().includes(q) ||
      (p.email && p.email.toLowerCase().includes(q)) ||
      p.phone_number.includes(q)
    );
  }

  filtered.sort((a, b) => {
    const valA = a[sortBy] || '';
    const valB = b[sortBy] || '';
    return sortOrder.toLowerCase() === 'asc' ? (valA > valB ? 1 : -1) : (valA < valB ? 1 : -1);
  });

  const paginated = filtered.slice(offset, offset + limitNum);

  return {
    data: paginated,
    pagination: {
      total: filtered.length,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(filtered.length / limitNum)
    }
  };
};

export const getPatientById = async (id) => {
  if (isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseClient();
      const { data, error } = await supabase.from('patients').select('*').eq('patient_id', id).eq('is_deleted', false).single();
      if (error) throw error;
      return data;
    } catch (err) {
      console.warn('[Patients Service] Supabase getById fallback:', err.message);
    }
  }

  const patient = memoryPatients.find(p => p.patient_id === id && !p.is_deleted);
  if (!patient) {
    const err = new Error('Patient not found');
    err.statusCode = 404;
    throw err;
  }
  return patient;
};

export const createPatient = async (patientData, createdByUserId = null) => {
  const newPatient = {
    patient_id: crypto.randomUUID(),
    ...patientData,
    is_deleted: false,
    deleted_at: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    created_by: createdByUserId
  };

  if (isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseClient();
      const { data, error } = await supabase.from('patients').insert([newPatient]).select().single();
      if (error) throw error;
      return data;
    } catch (err) {
      console.warn('[Patients Service] Supabase create fallback:', err.message);
    }
  }

  memoryPatients.unshift(newPatient);
  return newPatient;
};

export const updatePatient = async (id, updateData, updatedByUserId = null) => {
  const patch = {
    ...updateData,
    updated_at: new Date().toISOString(),
    updated_by: updatedByUserId
  };

  if (isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseClient();
      const { data, error } = await supabase
        .from('patients')
        .update(patch)
        .eq('patient_id', id)
        .eq('is_deleted', false)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (err) {
      console.warn('[Patients Service] Supabase update fallback:', err.message);
    }
  }

  const index = memoryPatients.findIndex(p => p.patient_id === id && !p.is_deleted);
  if (index === -1) {
    const err = new Error('Patient not found for update');
    err.statusCode = 404;
    throw err;
  }

  memoryPatients[index] = { ...memoryPatients[index], ...patch };
  return memoryPatients[index];
};

export const softDeletePatient = async (id, deletedByUserId = null) => {
  const patch = {
    is_deleted: true,
    deleted_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    updated_by: deletedByUserId
  };

  if (isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseClient();
      const { data, error } = await supabase
        .from('patients')
        .update(patch)
        .eq('patient_id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (err) {
      console.warn('[Patients Service] Supabase delete fallback:', err.message);
    }
  }

  const index = memoryPatients.findIndex(p => p.patient_id === id && !p.is_deleted);
  if (index === -1) {
    const err = new Error('Patient not found for deletion');
    err.statusCode = 404;
    throw err;
  }

  memoryPatients[index] = { ...memoryPatients[index], ...patch };
  return { success: true, message: 'Patient soft-deleted successfully' };
};
