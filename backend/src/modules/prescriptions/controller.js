import { validatePrescriptionPayload } from './validator.js';
import * as prescriptionService from './service.js';

export const getAllPrescriptions = async (req, res, next) => {
  try {
    const { page, limit, search, sortBy, sortOrder } = req.query;
    const result = await prescriptionService.getPrescriptions({ page, limit, search, sortBy, sortOrder });

    return res.status(200).json({
      success: true,
      message: 'Prescriptions retrieved successfully',
      data: result.data,
      pagination: result.pagination,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const getPrescription = async (req, res, next) => {
  try {
    const { id } = req.params;
    const data = await prescriptionService.getPrescriptionById(id);

    return res.status(200).json({
      success: true,
      data,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const createPrescriptionRecord = async (req, res, next) => {
  try {
    const validation = validatePrescriptionPayload(req.body, false);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.errors,
        timestamp: new Date().toISOString()
      });
    }

    const created = await prescriptionService.createPrescription(req.body, req.user?.id);

    return res.status(201).json({
      success: true,
      message: 'Prescription issued successfully',
      data: created,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const updatePrescriptionRecord = async (req, res, next) => {
  try {
    const { id } = req.params;
    const validation = validatePrescriptionPayload(req.body, true);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.errors,
        timestamp: new Date().toISOString()
      });
    }

    const updated = await prescriptionService.updatePrescription(id, req.body, req.user?.id);

    return res.status(200).json({
      success: true,
      message: 'Prescription updated successfully',
      data: updated,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const deletePrescriptionRecord = async (req, res, next) => {
  try {
    const { id } = req.params;
    await prescriptionService.softDeletePrescription(id, req.user?.id);

    return res.status(200).json({
      success: true,
      message: 'Prescription soft-deleted successfully',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};
