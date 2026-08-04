import { validateClinicalNotesPayload } from './validator.js';
import * as clinicalNotesService from './service.js';

export const getAllClinicalNotes = async (req, res, next) => {
  try {
    const { page, limit, search, sortBy, sortOrder } = req.query;
    const result = await clinicalNotesService.getClinicalNotes({ page, limit, search, sortBy, sortOrder });

    return res.status(200).json({
      success: true,
      message: 'Clinical notes retrieved successfully',
      data: result.data,
      pagination: result.pagination,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const getClinicalNote = async (req, res, next) => {
  try {
    const { id } = req.params;
    const data = await clinicalNotesService.getClinicalNoteById(id);

    return res.status(200).json({
      success: true,
      data,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const createClinicalNoteRecord = async (req, res, next) => {
  try {
    const validation = validateClinicalNotesPayload(req.body, false);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.errors,
        timestamp: new Date().toISOString()
      });
    }

    const created = await clinicalNotesService.createClinicalNote(req.body, req.user?.id);

    return res.status(201).json({
      success: true,
      message: 'Clinical note recorded successfully',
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

export const updateClinicalNoteRecord = async (req, res, next) => {
  try {
    const { id } = req.params;
    const validation = validateClinicalNotesPayload(req.body, true);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.errors,
        timestamp: new Date().toISOString()
      });
    }

    const updated = await clinicalNotesService.updateClinicalNote(id, req.body, req.user?.id);

    return res.status(200).json({
      success: true,
      message: 'Clinical note updated successfully',
      data: updated,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const deleteClinicalNoteRecord = async (req, res, next) => {
  try {
    const { id } = req.params;
    await clinicalNotesService.softDeleteClinicalNote(id, req.user?.id);

    return res.status(200).json({
      success: true,
      message: 'Clinical note soft-deleted successfully',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};
