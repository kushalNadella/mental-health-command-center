/**
 * Follow-ups Input Validator
 */

export const validateFollowUpPayload = (data, isUpdate = false) => {
  const errors = [];

  if (!isUpdate || data.appointment_id !== undefined) {
    if (!data.appointment_id || typeof data.appointment_id !== 'string') {
      errors.push('Valid appointment_id is required');
    }
  }

  if (!isUpdate || data.followup_date !== undefined) {
    if (!data.followup_date || isNaN(Date.parse(data.followup_date))) {
      errors.push('Valid followup_date (YYYY-MM-DD) is required');
    }
  }

  if (!isUpdate || data.reason !== undefined) {
    if (!data.reason || typeof data.reason !== 'string' || !data.reason.trim()) {
      errors.push('Reason for follow-up is required');
    }
  }

  if (data.status !== undefined) {
    const validStatuses = ['Scheduled', 'Completed', 'Missed'];
    if (!validStatuses.includes(data.status)) {
      errors.push(`Status must be one of: ${validStatuses.join(', ')}`);
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};
