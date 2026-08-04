import { validateDoctorPayload } from './doctor.validator.js';
import * as doctorService from './doctor.service.js';

export const getAllDoctors = async (req, res, next) => {
  try {
    const { page, limit, search, sortBy, sortOrder, status } = req.query;
    const result = await doctorService.getDoctors({ page, limit, search, sortBy, sortOrder, status });

    return res.status(200).json({
      success: true,
      message: 'Doctors retrieved successfully',
      data: result.data,
      pagination: result.pagination,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const getDoctor = async (req, res, next) => {
  try {
    const { id } = req.params;
    const doctor = await doctorService.getDoctorById(id);

    return res.status(200).json({
      success: true,
      data: doctor,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const createDoctorRecord = async (req, res, next) => {
  try {
    const validation = validateDoctorPayload(req.body, false);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.errors,
        timestamp: new Date().toISOString()
      });
    }

    const created = await doctorService.createDoctor(req.body, req.user?.id);

    return res.status(201).json({
      success: true,
      message: 'Doctor profile created successfully',
      data: created,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const updateDoctorRecord = async (req, res, next) => {
  try {
    const { id } = req.params;
    const validation = validateDoctorPayload(req.body, true);

    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.errors,
        timestamp: new Date().toISOString()
      });
    }

    const updated = await doctorService.updateDoctor(id, req.body, req.user?.id);

    return res.status(200).json({
      success: true,
      message: 'Doctor profile updated successfully',
      data: updated,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const deleteDoctorRecord = async (req, res, next) => {
  try {
    const { id } = req.params;
    await doctorService.softDeleteDoctor(id, req.user?.id);

    return res.status(200).json({
      success: true,
      message: 'Doctor profile soft-deleted successfully',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};
