/**
 * AI Prediction Input Validator
 */

export const validatePredictionPayload = (data) => {
  const errors = [];

  if (data.age === undefined || isNaN(Number(data.age))) {
    errors.push('Valid age is required');
  }

  if (!data.gender || typeof data.gender !== 'string') {
    errors.push('Gender is required');
  }

  if (data.distance_km === undefined || isNaN(Number(data.distance_km))) {
    errors.push('Valid distance_km is required');
  }

  if (data.travel_time_min === undefined || isNaN(Number(data.travel_time_min))) {
    errors.push('Valid travel_time_min is required');
  }

  if (data.waiting_days === undefined || isNaN(Number(data.waiting_days))) {
    errors.push('Valid waiting_days is required');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};
