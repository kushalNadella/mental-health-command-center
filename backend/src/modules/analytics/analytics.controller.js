import * as analyticsService from './analytics.service.js';

export const getAnalyticsDashboardController = async (req, res, next) => {
  try {
    const data = await analyticsService.getAnalyticsDashboard();
    return res.status(200).json({
      success: true,
      data,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const getRiskDistributionController = async (req, res, next) => {
  try {
    const data = await analyticsService.getRiskDistribution();
    return res.status(200).json({
      success: true,
      data,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const getTrendsController = async (req, res, next) => {
  try {
    const data = await analyticsService.getTrends();
    return res.status(200).json({
      success: true,
      data,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const getAIInsightsController = async (req, res, next) => {
  try {
    const data = await analyticsService.getAIInsights();
    return res.status(200).json({
      success: true,
      data,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const getAnalyticsReportController = async (req, res, next) => {
  try {
    const data = await analyticsService.getAnalyticsReport();
    return res.status(200).json({
      success: true,
      data,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};
