import * as workflowService from './workflow.service.js';

export const getDashboardMetrics = async (req, res, next) => {
  try {
    const data = await workflowService.getWorkflowDashboard();
    return res.status(200).json({
      success: true,
      message: 'Workflow dashboard statistics retrieved successfully',
      data,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const getPatientProfileDetails = async (req, res, next) => {
  try {
    const { patientId } = req.params;
    const data = await workflowService.getPatientProfile(patientId);
    return res.status(200).json({
      success: true,
      message: 'Patient workflow profile retrieved successfully',
      data,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const getPatientTimelineEvents = async (req, res, next) => {
  try {
    const { patientId } = req.params;
    const data = await workflowService.getPatientTimeline(patientId);
    return res.status(200).json({
      success: true,
      message: 'Patient chronological timeline retrieved successfully',
      data,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const getConsultationSummaryReport = async (req, res, next) => {
  try {
    const { appointmentId } = req.params;
    const data = await workflowService.getConsultationSummary(appointmentId);
    return res.status(200).json({
      success: true,
      message: 'Consultation summary report retrieved successfully',
      data,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const getWorkflowProgressInfo = async (req, res, next) => {
  try {
    const { appointmentId } = req.params;
    const data = await workflowService.getWorkflowProgress(appointmentId);
    return res.status(200).json({
      success: true,
      message: 'Workflow progress retrieved successfully',
      data,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};
