/**
 * AI Analytics Validator
 */

export const validateAnalyticsQuery = (query) => {
  const errors = [];
  if (query.limit && isNaN(Number(query.limit))) {
    errors.push('Limit parameter must be a valid number');
  }
  return {
    isValid: errors.length === 0,
    errors
  };
};
