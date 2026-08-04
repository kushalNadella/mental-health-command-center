/**
 * Doctor Input Validator
 */

export const validateDoctorPayload = (data, isUpdate = false) => {
  const errors = [];

  if (!isUpdate || data.full_name !== undefined) {
    if (!data.full_name || typeof data.full_name !== 'string' || !data.full_name.trim()) {
      errors.push('Doctor full name is required');
    }
  }

  if (!isUpdate || data.specialization !== undefined) {
    if (!data.specialization || typeof data.specialization !== 'string' || !data.specialization.trim()) {
      errors.push('Specialization is required');
    }
  }

  if (!isUpdate || data.phone_number !== undefined) {
    if (!data.phone_number || typeof data.phone_number !== 'string' || data.phone_number.trim().length < 7) {
      errors.push('Valid phone number is required');
    }
  }

  if (!isUpdate || data.email !== undefined) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email)) {
      errors.push('Valid email address is required');
    }
  }

  if (data.availability_status !== undefined) {
    const validStatuses = ['Available', 'On Leave', 'Busy'];
    if (!validStatuses.includes(data.availability_status)) {
      errors.push(`Availability status must be one of: ${validStatuses.join(', ')}`);
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};
