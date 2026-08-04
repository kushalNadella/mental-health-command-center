import { validatePatientPayload } from './patient.validator.js';
import * as patientService from './patient.service.js';

export const getAllPatients = async (req, res, next) => {
  try {
    const { page, limit, search, sortBy, sortOrder } = req.query;
    const result = await patientService.getPatients({ page, limit, search, sortBy, sortOrder });

    return res.status(200).json({
      success: true,
      message: 'Patients retrieved successfully',
      data: result.data,
      pagination: result.pagination,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const getPatient = async (req, res, next) => {
  try {
    const { id } = req.params;
    const patient = await patientService.getPatientById(id);

    return res.status(200).json({
      success: true,
      data: patient,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const createPatientRecord = async (req, res, next) => {
  try {
    const validation = validatePatientPayload(req.body, false);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.errors,
        timestamp: new Date().toISOString()
      });
    }

    const created = await patientService.createPatient(req.body, req.user?.id);

    return res.status(201).json({
      success: true,
      message: 'Patient registered successfully',
      data: created,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const updatePatientRecord = async (req, res, next) => {
  try {
    const { id } = req.params;
    const validation = validatePatientPayload(req.body, true);

    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.errors,
        timestamp: new Date().toISOString()
      });
    }

    const updated = await patientService.updatePatient(id, req.body, req.user?.id);

    return res.status(200).json({
      success: true,
      message: 'Patient details updated successfully',
      data: updated,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const deletePatientRecord = async (req, res, next) => {
  try {
    const { id } = req.params;
    await patientService.softDeletePatient(id, req.user?.id);

    return res.status(200).json({
      success: true,
      message: 'Patient record soft-deleted successfully',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};
