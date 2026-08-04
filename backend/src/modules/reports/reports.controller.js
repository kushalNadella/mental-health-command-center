import * as reportsService from './reports.service.js';

export const getReportsDashboardController = async (req, res, next) => {
  try {
    const data = await reportsService.getReportsDashboard();
    return res.status(200).json({
      success: true,
      data,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const getClinicalReportsController = async (req, res, next) => {
  try {
    const data = await reportsService.getClinicalReports();
    return res.status(200).json({
      success: true,
      data,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const getOperationsReportsController = async (req, res, next) => {
  try {
    const data = await reportsService.getOperationsReports();
    return res.status(200).json({
      success: true,
      data,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const getExecutiveReportController = async (req, res, next) => {
  try {
    const data = await reportsService.getExecutiveReport();
    return res.status(200).json({
      success: true,
      data,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const getReportsExportController = async (req, res, next) => {
  try {
    const data = await reportsService.getReportsExport();
    return res.status(200).json({
      success: true,
      data,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};
