/**
 * Clinical Notes Input Validator
 */

export const validateClinicalNotesPayload = (data, isUpdate = false) => {
  const errors = [];

  if (!isUpdate || data.appointment_id !== undefined) {
    if (!data.appointment_id || typeof data.appointment_id !== 'string') {
      errors.push('Valid appointment_id is required');
    }
  }

  if (!isUpdate || data.observations !== undefined) {
    if (!data.observations || typeof data.observations !== 'string' || !data.observations.trim()) {
      errors.push('Clinical observations are required');
    }
  }

  if (!isUpdate || data.recommendations !== undefined) {
    if (!data.recommendations || typeof data.recommendations !== 'string' || !data.recommendations.trim()) {
      errors.push('Clinical recommendations are required');
    }
  }

  if (!isUpdate || data.consultation_notes !== undefined) {
    if (!data.consultation_notes || typeof data.consultation_notes !== 'string' || !data.consultation_notes.trim()) {
      errors.push('Consultation notes summary is required');
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};
