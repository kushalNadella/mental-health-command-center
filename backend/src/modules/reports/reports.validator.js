/**
 * Reporting & Business Intelligence Validator
 */

export const validateReportQuery = (query) => {
  const errors = [];
  if (query.startDate && isNaN(Date.parse(query.startDate))) {
    errors.push('startDate must be a valid date format');
  }
  if (query.endDate && isNaN(Date.parse(query.endDate))) {
    errors.push('endDate must be a valid date format');
  }
  return {
    isValid: errors.length === 0,
    errors
  };
};
