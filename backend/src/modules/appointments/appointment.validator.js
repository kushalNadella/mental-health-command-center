/**
 * Appointment Input Validator
 */

export const validateAppointmentPayload = (data, isUpdate = false) => {
  const errors = [];

  if (!isUpdate || data.patient_id !== undefined) {
    if (!data.patient_id || typeof data.patient_id !== 'string') {
      errors.push('Patient selection (patient_id) is required');
    }
  }

  if (!isUpdate || data.doctor_id !== undefined) {
    if (!data.doctor_id || typeof data.doctor_id !== 'string') {
      errors.push('Doctor selection (doctor_id) is required');
    }
  }

  if (!isUpdate || data.appointment_date !== undefined) {
    if (!data.appointment_date || isNaN(Date.parse(data.appointment_date))) {
      errors.push('Valid appointment date is required (YYYY-MM-DD)');
    }
  }

  if (!isUpdate || data.appointment_time !== undefined) {
    if (!data.appointment_time || typeof data.appointment_time !== 'string') {
      errors.push('Valid appointment time is required (e.g. 10:00:00)');
    }
  }

  if (data.status !== undefined) {
    const validStatuses = ['Scheduled', 'Completed', 'Cancelled', 'In Progress'];
    if (!validStatuses.includes(data.status)) {
      errors.push(`Status must be one of: ${validStatuses.join(', ')}`);
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};
