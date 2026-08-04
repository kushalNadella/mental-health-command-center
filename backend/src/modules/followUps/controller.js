import { validateFollowUpPayload } from './validator.js';
import * as followUpService from './service.js';

export const getAllFollowUps = async (req, res, next) => {
  try {
    const { page, limit, search, sortBy, sortOrder, status } = req.query;
    const result = await followUpService.getFollowUps({ page, limit, search, sortBy, sortOrder, status });

    return res.status(200).json({
      success: true,
      message: 'Follow-ups retrieved successfully',
      data: result.data,
      pagination: result.pagination,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const getFollowUp = async (req, res, next) => {
  try {
    const { id } = req.params;
    const data = await followUpService.getFollowUpById(id);

    return res.status(200).json({
      success: true,
      data,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const createFollowUpRecord = async (req, res, next) => {
  try {
    const validation = validateFollowUpPayload(req.body, false);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.errors,
        timestamp: new Date().toISOString()
      });
    }

    const created = await followUpService.createFollowUp(req.body, req.user?.id);

    return res.status(201).json({
      success: true,
      message: 'Follow-up scheduled successfully',
      data: created,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const updateFollowUpRecord = async (req, res, next) => {
  try {
    const { id } = req.params;
    const validation = validateFollowUpPayload(req.body, true);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.errors,
        timestamp: new Date().toISOString()
      });
    }

    const updated = await followUpService.updateFollowUp(id, req.body, req.user?.id);

    return res.status(200).json({
      success: true,
      message: 'Follow-up updated successfully',
      data: updated,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const deleteFollowUpRecord = async (req, res, next) => {
  try {
    const { id } = req.params;
    await followUpService.softDeleteFollowUp(id, req.user?.id);

    return res.status(200).json({
      success: true,
      message: 'Follow-up soft-deleted successfully',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};
