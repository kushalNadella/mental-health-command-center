import { getSupabaseClient, isSupabaseConfigured } from '../../config/supabase.js';
import crypto from 'crypto';

// In-memory fallback store for local testing
const memoryDoctors = [
  {
    doctor_id: 'd1111111-1111-1111-1111-111111111111',
    full_name: 'Dr. Marcus Vance',
    specialization: 'Clinical Psychiatry',
    phone_number: '+1-555-0101',
    email: 'marcus.vance@commandcenter.health',
    address: 'Suite 402, Behavioral Health Wing',
    availability_status: 'Available',
    is_deleted: false,
    deleted_at: null,
    created_at: new Date('2026-08-01T10:00:00Z').toISOString(),
    updated_at: new Date('2026-08-01T10:00:00Z').toISOString()
  },
  {
    doctor_id: 'd2222222-2222-2222-2222-222222222222',
    full_name: 'Dr. Elena Rostova',
    specialization: 'Neuropsychology',
    phone_number: '+1-555-0102',
    email: 'elena.rostova@commandcenter.health',
    address: 'Suite 305, Cognitive Research Center',
    availability_status: 'Available',
    is_deleted: false,
    deleted_at: null,
    created_at: new Date('2026-08-02T11:00:00Z').toISOString(),
    updated_at: new Date('2026-08-02T11:00:00Z').toISOString()
  },
  {
    doctor_id: 'd3333333-3333-3333-3333-333333333333',
    full_name: 'Dr. Jonathan Reed',
    specialization: 'Adolescent Behavioral Therapy',
    phone_number: '+1-555-0103',
    email: 'jonathan.reed@commandcenter.health',
    address: 'Suite 108, Pediatric Care Unit',
    availability_status: 'On Leave',
    is_deleted: false,
    deleted_at: null,
    created_at: new Date('2026-08-03T09:00:00Z').toISOString(),
    updated_at: new Date('2026-08-03T09:00:00Z').toISOString()
  }
];

export const getDoctors = async ({ page = 1, limit = 10, search = '', sortBy = 'created_at', sortOrder = 'desc', status = '' }) => {
  const pageNum = parseInt(page, 10) || 1;
  const limitNum = parseInt(limit, 10) || 10;
  const offset = (pageNum - 1) * limitNum;

  if (isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseClient();
      let query = supabase.from('doctors').select('*', { count: 'exact' }).eq('is_deleted', false);

      if (status) {
        query = query.eq('availability_status', status);
      }

      if (search) {
        query = query.or(`full_name.ilike.%${search}%,specialization.ilike.%${search}%,email.ilike.%${search}%`);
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
      console.warn('[Doctors Service] Supabase query fallback:', err.message);
    }
  }

  let filtered = memoryDoctors.filter(d => !d.is_deleted);
  if (status) {
    filtered = filtered.filter(d => d.availability_status === status);
  }
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(d =>
      d.full_name.toLowerCase().includes(q) ||
      d.specialization.toLowerCase().includes(q) ||
      d.email.toLowerCase().includes(q)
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

export const getDoctorById = async (id) => {
  if (isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseClient();
      const { data, error } = await supabase.from('doctors').select('*').eq('doctor_id', id).eq('is_deleted', false).single();
      if (error) throw error;
      return data;
    } catch (err) {
      console.warn('[Doctors Service] Supabase getById fallback:', err.message);
    }
  }

  const doctor = memoryDoctors.find(d => d.doctor_id === id && !d.is_deleted);
  if (!doctor) {
    const err = new Error('Doctor not found');
    err.statusCode = 404;
    throw err;
  }
  return doctor;
};

export const createDoctor = async (doctorData, createdByUserId = null) => {
  const newDoctor = {
    doctor_id: crypto.randomUUID(),
    availability_status: 'Available',
    ...doctorData,
    is_deleted: false,
    deleted_at: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    created_by: createdByUserId
  };

  if (isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseClient();
      const { data, error } = await supabase.from('doctors').insert([newDoctor]).select().single();
      if (error) throw error;
      return data;
    } catch (err) {
      console.warn('[Doctors Service] Supabase create fallback:', err.message);
    }
  }

  memoryDoctors.unshift(newDoctor);
  return newDoctor;
};

export const updateDoctor = async (id, updateData, updatedByUserId = null) => {
  const patch = {
    ...updateData,
    updated_at: new Date().toISOString(),
    updated_by: updatedByUserId
  };

  if (isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseClient();
      const { data, error } = await supabase
        .from('doctors')
        .update(patch)
        .eq('doctor_id', id)
        .eq('is_deleted', false)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (err) {
      console.warn('[Doctors Service] Supabase update fallback:', err.message);
    }
  }

  const index = memoryDoctors.findIndex(d => d.doctor_id === id && !d.is_deleted);
  if (index === -1) {
    const err = new Error('Doctor not found for update');
    err.statusCode = 404;
    throw err;
  }

  memoryDoctors[index] = { ...memoryDoctors[index], ...patch };
  return memoryDoctors[index];
};

export const softDeleteDoctor = async (id, deletedByUserId = null) => {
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
        .from('doctors')
        .update(patch)
        .eq('doctor_id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (err) {
      console.warn('[Doctors Service] Supabase delete fallback:', err.message);
    }
  }

  const index = memoryDoctors.findIndex(d => d.doctor_id === id && !d.is_deleted);
  if (index === -1) {
    const err = new Error('Doctor not found for deletion');
    err.statusCode = 404;
    throw err;
  }

  memoryDoctors[index] = { ...memoryDoctors[index], ...patch };
  return { success: true, message: 'Doctor soft-deleted successfully' };
};
