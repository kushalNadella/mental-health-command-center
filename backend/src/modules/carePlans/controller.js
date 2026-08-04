import { validateCarePlanPayload } from './validator.js';
import * as carePlanService from './service.js';

export const getAllCarePlans = async (req, res, next) => {
  try {
    const { page, limit, search, sortBy, sortOrder, status } = req.query;
    const result = await carePlanService.getCarePlans({ page, limit, search, sortBy, sortOrder, status });

    return res.status(200).json({
      success: true,
      message: 'Care plans retrieved successfully',
      data: result.data,
      pagination: result.pagination,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const getCarePlan = async (req, res, next) => {
  try {
    const { id } = req.params;
    const data = await carePlanService.getCarePlanById(id);

    return res.status(200).json({
      success: true,
      data,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const createCarePlanRecord = async (req, res, next) => {
  try {
    const validation = validateCarePlanPayload(req.body, false);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.errors,
        timestamp: new Date().toISOString()
      });
    }

    const created = await carePlanService.createCarePlan(req.body, req.user?.id);

    return res.status(201).json({
      success: true,
      message: 'Care plan created successfully',
      data: created,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    if (error.statusCode === 400) {
      return res.status(400).json({
        success: false,
        message: error.message,
        timestamp: new Date().toISOString()
      });
    }
    next(error);
  }
};

export const updateCarePlanRecord = async (req, res, next) => {
  try {
    const { id } = req.params;
    const validation = validateCarePlanPayload(req.body, true);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.errors,
        timestamp: new Date().toISOString()
      });
    }

    const updated = await carePlanService.updateCarePlan(id, req.body, req.user?.id);

    return res.status(200).json({
      success: true,
      message: 'Care plan updated successfully',
      data: updated,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const deleteCarePlanRecord = async (req, res, next) => {
  try {
    const { id } = req.params;
    await carePlanService.softDeleteCarePlan(id, req.user?.id);

    return res.status(200).json({
      success: true,
      message: 'Care plan soft-deleted successfully',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};
