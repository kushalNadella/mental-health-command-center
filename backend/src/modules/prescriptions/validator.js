/**
 * Prescriptions Input Validator
 */

export const validatePrescriptionPayload = (data, isUpdate = false) => {
  const errors = [];

  if (!isUpdate || data.appointment_id !== undefined) {
    if (!data.appointment_id || typeof data.appointment_id !== 'string') {
      errors.push('Valid appointment_id is required');
    }
  }

  if (!isUpdate || data.medicine_name !== undefined) {
    if (!data.medicine_name || typeof data.medicine_name !== 'string' || !data.medicine_name.trim()) {
      errors.push('Medicine name is required');
    }
  }

  if (!isUpdate || data.dosage !== undefined) {
    if (!data.dosage || typeof data.dosage !== 'string' || !data.dosage.trim()) {
      errors.push('Dosage instructions (e.g. 50mg) are required');
    }
  }

  if (!isUpdate || data.frequency !== undefined) {
    if (!data.frequency || typeof data.frequency !== 'string' || !data.frequency.trim()) {
      errors.push('Frequency (e.g. Once daily) is required');
    }
  }

  if (!isUpdate || data.duration !== undefined) {
    if (!data.duration || typeof data.duration !== 'string' || !data.duration.trim()) {
      errors.push('Duration (e.g. 30 days) is required');
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};
