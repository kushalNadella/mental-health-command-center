import { getSupabaseClient, isSupabaseConfigured } from '../../config/supabase.js';
import crypto from 'crypto';
import { getPatientById } from '../patients/patient.service.js';
import { getDoctorById } from '../doctors/doctor.service.js';

// In-memory fallback store for local testing
const memoryAppointments = [
  {
    appointment_id: 'b1111111-1111-1111-1111-111111111111',
    patient_id: 'p1111111-1111-1111-1111-111111111111',
    doctor_id: 'd1111111-1111-1111-1111-111111111111',
    manager_id: 'usr_dummy_001',
    appointment_date: '2026-08-10',
    appointment_time: '10:00:00',
    status: 'Scheduled',
    notes: 'Initial psychiatric evaluation and intake assessment.',
    patient_name: 'Robert Chen',
    doctor_name: 'Dr. Marcus Vance',
    doctor_specialization: 'Clinical Psychiatry',
    is_deleted: false,
    deleted_at: null,
    created_at: new Date('2026-08-01T10:00:00Z').toISOString(),
    updated_at: new Date('2026-08-01T10:00:00Z').toISOString()
  },
  {
    appointment_id: 'b2222222-2222-2222-2222-222222222222',
    patient_id: 'p2222222-2222-2222-2222-222222222222',
    doctor_id: 'd2222222-2222-2222-2222-222222222222',
    manager_id: 'usr_dummy_001',
    appointment_date: '2026-08-10',
    appointment_time: '11:30:00',
    status: 'In Progress',
    notes: 'Cognitive assessment follow-up session.',
    patient_name: 'Amanda Miller',
    doctor_name: 'Dr. Elena Rostova',
    doctor_specialization: 'Neuropsychology',
    is_deleted: false,
    deleted_at: null,
    created_at: new Date('2026-08-02T11:00:00Z').toISOString(),
    updated_at: new Date('2026-08-02T11:00:00Z').toISOString()
  }
];

/**
 * Helper to dynamically resolve linked Patient Name, Doctor Name, and Doctor Specialization
 */
export const resolveAppointmentRelations = async (appt) => {
  if (!appt) return appt;

  let patientName = appt.patient_name || appt.patients?.full_name;
  let doctorName = appt.doctor_name || appt.doctors?.full_name;
  let doctorSpec = appt.doctor_specialization || appt.doctors?.specialization;

  if (!patientName && appt.patient_id) {
    try {
      const p = await getPatientById(appt.patient_id);
      if (p) patientName = p.full_name;
    } catch (e) {
      patientName = 'Unknown Patient';
    }
  }

  if ((!doctorName || !doctorSpec) && appt.doctor_id) {
    try {
      const d = await getDoctorById(appt.doctor_id);
      if (d) {
        doctorName = d.full_name;
        doctorSpec = d.specialization;
      }
    } catch (e) {
      doctorName = 'Unknown Doctor';
      doctorSpec = 'General';
    }
  }

  return {
    ...appt,
    patient_name: patientName || 'Unknown Patient',
    doctor_name: doctorName || 'Unknown Doctor',
    doctor_specialization: doctorSpec || 'General'
  };
};

/**
 * Validate that the specified doctor does not have an active booking at the same date and time
 */
const checkDoctorScheduleConflict = async (doctorId, appointmentDate, appointmentTime, excludeAppointmentId = null) => {
  if (isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseClient();
      let query = supabase
        .from('appointments')
        .select('appointment_id')
        .eq('doctor_id', doctorId)
        .eq('appointment_date', appointmentDate)
        .eq('appointment_time', appointmentTime)
        .eq('is_deleted', false)
        .in('status', ['Scheduled', 'In Progress']);

      if (excludeAppointmentId) {
        query = query.neq('appointment_id', excludeAppointmentId);
      }

      const { data, error } = await query;
      if (error) throw error;

      if (data && data.length > 0) {
        const conflictErr = new Error(`Doctor conflict: Selected doctor is already booked at ${appointmentDate} ${appointmentTime}.`);
        conflictErr.statusCode = 409;
        throw conflictErr;
      }
      return;
    } catch (err) {
      if (err.statusCode === 409) throw err;
      console.warn('[Appointment Conflict Check] Supabase check fallback:', err.message);
    }
  }

  // Fallback memory conflict check
  const conflict = memoryAppointments.find(a =>
    !a.is_deleted &&
    a.doctor_id === doctorId &&
    a.appointment_date === appointmentDate &&
    a.appointment_time === appointmentTime &&
    ['Scheduled', 'In Progress'].includes(a.status) &&
    (excludeAppointmentId ? a.appointment_id !== excludeAppointmentId : true)
  );

  if (conflict) {
    const conflictErr = new Error(`Doctor conflict: Selected doctor is already booked at ${appointmentDate} ${appointmentTime}.`);
    conflictErr.statusCode = 409;
    throw conflictErr;
  }
};

export const getAppointments = async ({
  page = 1,
  limit = 10,
  search = '',
  sortBy = 'created_at',
  sortOrder = 'desc',
  status = '',
  doctor_id = '',
  patient_id = ''
}) => {
  const pageNum = parseInt(page, 10) || 1;
  const limitNum = parseInt(limit, 10) || 10;
  const offset = (pageNum - 1) * limitNum;

  if (isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseClient();
      let query = supabase
        .from('appointments')
        .select(`
          *,
          patients:patient_id (full_name, phone_number),
          doctors:doctor_id (full_name, specialization)
        `, { count: 'exact' })
        .eq('is_deleted', false);

      if (status) query = query.eq('status', status);
      if (doctor_id) query = query.eq('doctor_id', doctor_id);
      if (patient_id) query = query.eq('patient_id', patient_id);

      if (search) {
        query = query.or(`notes.ilike.%${search}%,status.ilike.%${search}%`);
      }

      query = query.order(sortBy, { ascending: sortOrder.toLowerCase() === 'asc' });
      query = query.range(offset, offset + limitNum - 1);

      const { data, count, error } = await query;
      if (error) throw error;

      const formatted = await Promise.all((data || []).map(a => resolveAppointmentRelations(a)));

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
      console.warn('[Appointments Service] Supabase query fallback:', err.message);
    }
  }

  let filtered = memoryAppointments.filter(a => !a.is_deleted);
  if (status) filtered = filtered.filter(a => a.status === status);
  if (doctor_id) filtered = filtered.filter(a => a.doctor_id === doctor_id);
  if (patient_id) filtered = filtered.filter(a => a.patient_id === patient_id);

  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(a =>
      (a.notes && a.notes.toLowerCase().includes(q)) ||
      a.status.toLowerCase().includes(q) ||
      (a.patient_name && a.patient_name.toLowerCase().includes(q)) ||
      (a.doctor_name && a.doctor_name.toLowerCase().includes(q))
    );
  }

  filtered.sort((a, b) => {
    const valA = a[sortBy] || '';
    const valB = b[sortBy] || '';
    return sortOrder.toLowerCase() === 'asc' ? (valA > valB ? 1 : -1) : (valA < valB ? 1 : -1);
  });

  const paginated = filtered.slice(offset, offset + limitNum);
  const resolvedPaginated = await Promise.all(paginated.map(a => resolveAppointmentRelations(a)));

  return {
    data: resolvedPaginated,
    pagination: {
      total: filtered.length,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(filtered.length / limitNum)
    }
  };
};

export const getAppointmentById = async (id) => {
  if (isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseClient();
      const { data, error } = await supabase
        .from('appointments')
        .select(`
          *,
          patients:patient_id (full_name, phone_number, email),
          doctors:doctor_id (full_name, specialization, phone_number)
        `)
        .eq('appointment_id', id)
        .eq('is_deleted', false)
        .single();

      if (error) throw error;
      return await resolveAppointmentRelations(data);
    } catch (err) {
      console.warn('[Appointments Service] Supabase getById fallback:', err.message);
    }
  }

  const appt = memoryAppointments.find(a => a.appointment_id === id && !a.is_deleted);
  if (!appt) {
    const err = new Error('Appointment not found');
    err.statusCode = 404;
    throw err;
  }
  return await resolveAppointmentRelations(appt);
};

export const createAppointment = async (appointmentData, managerUserId = null) => {
  const { doctor_id, appointment_date, appointment_time } = appointmentData;

  // Prevent appointment conflict
  await checkDoctorScheduleConflict(doctor_id, appointment_date, appointment_time);

  const newAppt = {
    appointment_id: crypto.randomUUID(),
    status: 'Scheduled',
    manager_id: managerUserId,
    ...appointmentData,
    is_deleted: false,
    deleted_at: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    created_by: managerUserId
  };

  if (isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseClient();
      const { data, error } = await supabase.from('appointments').insert([newAppt]).select().single();
      if (error) throw error;
      return await getAppointmentById(data.appointment_id);
    } catch (err) {
      if (err.statusCode === 409) throw err;
      console.warn('[Appointments Service] Supabase create fallback:', err.message);
    }
  }

  const resolvedNewAppt = await resolveAppointmentRelations(newAppt);
  memoryAppointments.unshift(resolvedNewAppt);
  return resolvedNewAppt;
};

export const updateAppointment = async (id, updateData, updatedByUserId = null) => {
  const existing = await getAppointmentById(id);

  const targetDoctorId = updateData.doctor_id || existing.doctor_id;
  const targetDate = updateData.appointment_date || existing.appointment_date;
  const targetTime = updateData.appointment_time || existing.appointment_time;

  // Check schedule conflict if doctor/date/time changed
  if (
    targetDoctorId !== existing.doctor_id ||
    targetDate !== existing.appointment_date ||
    targetTime !== existing.appointment_time
  ) {
    await checkDoctorScheduleConflict(targetDoctorId, targetDate, targetTime, id);
  }

  const patch = {
    ...updateData,
    updated_at: new Date().toISOString(),
    updated_by: updatedByUserId
  };

  if (isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseClient();
      const { data, error } = await supabase
        .from('appointments')
        .update(patch)
        .eq('appointment_id', id)
        .eq('is_deleted', false)
        .select()
        .single();

      if (error) throw error;
      return await getAppointmentById(data.appointment_id);
    } catch (err) {
      if (err.statusCode === 409) throw err;
      console.warn('[Appointments Service] Supabase update fallback:', err.message);
    }
  }

  const index = memoryAppointments.findIndex(a => a.appointment_id === id && !a.is_deleted);
  if (index === -1) {
    const err = new Error('Appointment not found for update');
    err.statusCode = 404;
    throw err;
  }

  const merged = { ...memoryAppointments[index], ...patch };
  const resolvedMerged = await resolveAppointmentRelations(merged);
  memoryAppointments[index] = resolvedMerged;
  return resolvedMerged;
};

export const softDeleteAppointment = async (id, deletedByUserId = null) => {
  const patch = {
    is_deleted: true,
    deleted_at: new Date().toISOString(),
    status: 'Cancelled',
    updated_at: new Date().toISOString(),
    updated_by: deletedByUserId
  };

  if (isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseClient();
      const { data, error } = await supabase
        .from('appointments')
        .update(patch)
        .eq('appointment_id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (err) {
      console.warn('[Appointments Service] Supabase delete fallback:', err.message);
    }
  }

  const index = memoryAppointments.findIndex(a => a.appointment_id === id && !a.is_deleted);
  if (index === -1) {
    const err = new Error('Appointment not found for cancellation');
    err.statusCode = 404;
    throw err;
  }

  memoryAppointments[index] = { ...memoryAppointments[index], ...patch };
  return { success: true, message: 'Appointment cancelled and soft-deleted successfully' };
};
