import { validatePredictionPayload } from './prediction.validator.js';
import * as predictionService from './prediction.service.js';

export const trainModelController = async (req, res, next) => {
  try {
    const report = await predictionService.trainModel();
    return res.status(200).json({
      success: true,
      message: 'Random Forest model trained and serialized successfully',
      data: report,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const predictNoShowController = async (req, res, next) => {
  try {
    const validation = validatePredictionPayload(req.body);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.errors,
        timestamp: new Date().toISOString()
      });
    }

    const result = await predictionService.predictNoShow(req.body, req.user?.id);
    return res.status(200).json({
      success: true,
      message: 'No-show prediction and Gemini AI analysis completed',
      data: result,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const getModelInfoController = async (req, res, next) => {
  try {
    const info = await predictionService.getModelInfo();
    return res.status(200).json({
      success: true,
      data: info,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const getPredictionHistoryController = async (req, res, next) => {
  try {
    const history = await predictionService.getPredictionHistory();
    return res.status(200).json({
      success: true,
      data: history,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};
