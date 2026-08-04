/**
 * Care Plans Input Validator
 */

export const validateCarePlanPayload = (data, isUpdate = false) => {
  const errors = [];

  if (!isUpdate || data.appointment_id !== undefined) {
    if (!data.appointment_id || typeof data.appointment_id !== 'string') {
      errors.push('Valid appointment_id is required');
    }
  }

  if (!isUpdate || data.treatment_plan !== undefined) {
    if (!data.treatment_plan || typeof data.treatment_plan !== 'string' || !data.treatment_plan.trim()) {
      errors.push('Treatment plan description is required');
    }
  }

  if (!isUpdate || data.therapy_recommendation !== undefined) {
    if (!data.therapy_recommendation || typeof data.therapy_recommendation !== 'string' || !data.therapy_recommendation.trim()) {
      errors.push('Therapy recommendation is required');
    }
  }

  if (data.care_status !== undefined) {
    const validStatuses = ['Active', 'Completed', 'Discontinued'];
    if (!validStatuses.includes(data.care_status)) {
      errors.push(`Care status must be one of: ${validStatuses.join(', ')}`);
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};
