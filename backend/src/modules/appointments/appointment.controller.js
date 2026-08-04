import { validateAppointmentPayload } from './appointment.validator.js';
import * as appointmentService from './appointment.service.js';

export const getAllAppointments = async (req, res, next) => {
  try {
    const { page, limit, search, sortBy, sortOrder, status, doctor_id, patient_id } = req.query;
    const result = await appointmentService.getAppointments({
      page,
      limit,
      search,
      sortBy,
      sortOrder,
      status,
      doctor_id,
      patient_id
    });

    return res.status(200).json({
      success: true,
      message: 'Appointments retrieved successfully',
      data: result.data,
      pagination: result.pagination,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const getAppointment = async (req, res, next) => {
  try {
    const { id } = req.params;
    const appointment = await appointmentService.getAppointmentById(id);

    return res.status(200).json({
      success: true,
      data: appointment,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const createAppointmentRecord = async (req, res, next) => {
  try {
    const validation = validateAppointmentPayload(req.body, false);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.errors,
        timestamp: new Date().toISOString()
      });
    }

    const created = await appointmentService.createAppointment(req.body, req.user?.id);

    return res.status(201).json({
      success: true,
      message: 'Appointment booked successfully',
      data: created,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    if (error.statusCode === 409) {
      return res.status(409).json({
        success: false,
        message: error.message,
        errorType: 'SCHEDULE_CONFLICT',
        timestamp: new Date().toISOString()
      });
    }
    next(error);
  }
};

export const updateAppointmentRecord = async (req, res, next) => {
  try {
    const { id } = req.params;
    const validation = validateAppointmentPayload(req.body, true);

    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.errors,
        timestamp: new Date().toISOString()
      });
    }

    const updated = await appointmentService.updateAppointment(id, req.body, req.user?.id);

    return res.status(200).json({
      success: true,
      message: 'Appointment details updated successfully',
      data: updated,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    if (error.statusCode === 409) {
      return res.status(409).json({
        success: false,
        message: error.message,
        errorType: 'SCHEDULE_CONFLICT',
        timestamp: new Date().toISOString()
      });
    }
    next(error);
  }
};

export const deleteAppointmentRecord = async (req, res, next) => {
  try {
    const { id } = req.params;
    await appointmentService.softDeleteAppointment(id, req.user?.id);

    return res.status(200).json({
      success: true,
      message: 'Appointment cancelled and soft-deleted successfully',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};
