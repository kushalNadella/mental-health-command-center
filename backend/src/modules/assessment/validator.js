/**
 * Assessment Input Validator
 */

export const validateAssessmentPayload = (data, isUpdate = false) => {
  const errors = [];

  if (!isUpdate || data.appointment_id !== undefined) {
    if (!data.appointment_id || typeof data.appointment_id !== 'string') {
      errors.push('Valid appointment_id is required');
    }
  }

  if (!isUpdate || data.symptoms !== undefined) {
    if (!data.symptoms || typeof data.symptoms !== 'string' || !data.symptoms.trim()) {
      errors.push('Symptoms description is required');
    }
  }

  if (!isUpdate || data.severity !== undefined) {
    const validSeverities = ['Mild', 'Moderate', 'Severe'];
    if (!data.severity || !validSeverities.includes(data.severity)) {
      errors.push(`Severity must be one of: ${validSeverities.join(', ')}`);
    }
  }

  if (!isUpdate || data.diagnosis !== undefined) {
    if (!data.diagnosis || typeof data.diagnosis !== 'string' || !data.diagnosis.trim()) {
      errors.push('Clinical diagnosis is required');
    }
  }

  if (data.assessment_date !== undefined) {
    if (isNaN(Date.parse(data.assessment_date))) {
      errors.push('Valid assessment_date (YYYY-MM-DD) is required');
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};
