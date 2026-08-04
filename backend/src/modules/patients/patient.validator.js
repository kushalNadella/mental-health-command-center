/**
 * Patient Input Validator
 */

export const validatePatientPayload = (data, isUpdate = false) => {
  const errors = [];

  if (!isUpdate || data.full_name !== undefined) {
    if (!data.full_name || typeof data.full_name !== 'string' || !data.full_name.trim()) {
      errors.push('Full name is required');
    }
  }

  if (!isUpdate || data.date_of_birth !== undefined) {
    if (!data.date_of_birth || isNaN(Date.parse(data.date_of_birth))) {
      errors.push('Valid date of birth is required (YYYY-MM-DD)');
    }
  }

  if (!isUpdate || data.gender !== undefined) {
    const validGenders = ['Male', 'Female', 'Other', 'Prefer Not to Say'];
    if (!data.gender || !validGenders.includes(data.gender)) {
      errors.push(`Gender must be one of: ${validGenders.join(', ')}`);
    }
  }

  if (!isUpdate || data.phone_number !== undefined) {
    if (!data.phone_number || typeof data.phone_number !== 'string' || data.phone_number.trim().length < 7) {
      errors.push('Valid phone number is required');
    }
  }

  if (data.email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      errors.push('Invalid email format');
    }
  }

  if (!isUpdate || data.emergency_contact !== undefined) {
    if (!data.emergency_contact || typeof data.emergency_contact !== 'string' || !data.emergency_contact.trim()) {
      errors.push('Emergency contact details are required');
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};
