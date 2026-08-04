/**
 * Workflow Input Validator
 */

export const validateWorkflowParams = (params) => {
  const errors = [];

  if (params.patientId !== undefined && (!params.patientId || typeof params.patientId !== 'string')) {
    errors.push('Valid patientId parameter is required');
  }

  if (params.appointmentId !== undefined && (!params.appointmentId || typeof params.appointmentId !== 'string')) {
    errors.push('Valid appointmentId parameter is required');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};
