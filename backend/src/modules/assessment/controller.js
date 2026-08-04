import { validateAssessmentPayload } from './validator.js';
import * as assessmentService from './service.js';

export const getAllAssessments = async (req, res, next) => {
  try {
    const { page, limit, search, sortBy, sortOrder } = req.query;
    const result = await assessmentService.getAssessments({ page, limit, search, sortBy, sortOrder });

    return res.status(200).json({
      success: true,
      message: 'Assessments retrieved successfully',
      data: result.data,
      pagination: result.pagination,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const getAssessment = async (req, res, next) => {
  try {
    const { id } = req.params;
    const data = await assessmentService.getAssessmentById(id);

    return res.status(200).json({
      success: true,
      data,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const createAssessmentRecord = async (req, res, next) => {
  try {
    const validation = validateAssessmentPayload(req.body, false);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.errors,
        timestamp: new Date().toISOString()
      });
    }

    const created = await assessmentService.createAssessment(req.body, req.user?.id);

    return res.status(201).json({
      success: true,
      message: 'Clinical assessment recorded successfully',
      data: created,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const updateAssessmentRecord = async (req, res, next) => {
  try {
    const { id } = req.params;
    const validation = validateAssessmentPayload(req.body, true);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.errors,
        timestamp: new Date().toISOString()
      });
    }

    const updated = await assessmentService.updateAssessment(id, req.body, req.user?.id);

    return res.status(200).json({
      success: true,
      message: 'Assessment updated successfully',
      data: updated,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const deleteAssessmentRecord = async (req, res, next) => {
  try {
    const { id } = req.params;
    await assessmentService.softDeleteAssessment(id, req.user?.id);

    return res.status(200).json({
      success: true,
      message: 'Assessment soft-deleted successfully',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};
