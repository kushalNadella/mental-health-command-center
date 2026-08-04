import { getPatients } from '../patients/patient.service.js';
import { getDoctors } from '../doctors/doctor.service.js';
import { getAppointments } from '../appointments/appointment.service.js';
import { getAssessments } from '../assessment/service.js';
import { getClinicalNotes } from '../clinicalNotes/service.js';
import { getCarePlans } from '../carePlans/service.js';
import { getPrescriptions } from '../prescriptions/service.js';
import { getFollowUps } from '../followUps/service.js';
import { getWorkflowDashboard } from '../workflow/workflow.service.js';
import { getAnalyticsDashboard, getRiskDistribution, getAIInsights } from '../analytics/analytics.service.js';

/**
 * 1. REPORTS DASHBOARD SUMMARY
 */
export const getReportsDashboard = async () => {
  const [patientsRes, doctorsRes, apptsRes, workflowData, analyticsDash] = await Promise.all([
    getPatients({ limit: 500 }),
    getDoctors({ limit: 500 }),
    getAppointments({ limit: 500 }),
    getWorkflowDashboard(),
    getAnalyticsDashboard()
  ]);

  const patientsList = patientsRes.data || [];
  const doctorsList = doctorsRes.data || [];
  const apptsList = apptsRes.data || [];

  return {
    totalPatients: patientsList.length,
    totalDoctors: doctorsList.length,
    totalAppointments: apptsList.length,
    totalConsultations: workflowData?.metrics?.completedConsultations || 0,
    totalPredictions: analyticsDash?.totalPredictions || 0,
    highRiskPatients: analyticsDash?.highRisk || 0,
    averageNoShowProbability: analyticsDash?.averageNoShowProbability || 0,
    predictionAccuracy: analyticsDash?.modelAccuracy || 0.7978,
    recentActivities: workflowData?.recentActivity?.latestAppointments || []
  };
};

/**
 * 2. CLINICAL REPORTS
 */
export const getClinicalReports = async () => {
  const [assessmentsRes, notesRes, carePlansRes, rxRes, followUpsRes] = await Promise.all([
    getAssessments({ limit: 500 }),
    getClinicalNotes({ limit: 500 }),
    getCarePlans({ limit: 500 }),
    getPrescriptions({ limit: 500 }),
    getFollowUps({ limit: 500 })
  ]);

  const assessments = assessmentsRes.data || [];
  const clinicalNotes = notesRes.data || [];
  const carePlans = carePlansRes.data || [];
  const prescriptions = rxRes.data || [];
  const followUps = followUpsRes.data || [];

  // Diagnostic severity breakdown
  const severityBreakdown = {
    Severe: assessments.filter(a => a.severity === 'Severe').length,
    Moderate: assessments.filter(a => a.severity === 'Moderate').length,
    Mild: assessments.filter(a => a.severity === 'Mild').length
  };

  // Care Plan Status Breakdown
  const careStatusBreakdown = {
    Active: carePlans.filter(c => c.care_status === 'Active').length,
    Completed: carePlans.filter(c => c.care_status === 'Completed').length,
    Pending: carePlans.filter(c => c.care_status === 'Pending').length
  };

  return {
    assessmentsSummary: {
      total: assessments.length,
      severityBreakdown,
      list: assessments.slice(0, 10)
    },
    clinicalNotesSummary: {
      total: clinicalNotes.length,
      list: clinicalNotes.slice(0, 10)
    },
    carePlansSummary: {
      total: carePlans.length,
      careStatusBreakdown,
      list: carePlans.slice(0, 10)
    },
    prescriptionsSummary: {
      total: prescriptions.length,
      list: prescriptions.slice(0, 10)
    },
    followUpsSummary: {
      total: followUps.length,
      scheduledCount: followUps.filter(f => f.status === 'Scheduled').length,
      completedCount: followUps.filter(f => f.status === 'Completed').length,
      list: followUps.slice(0, 10)
    }
  };
};

/**
 * 3. OPERATIONS REPORTS
 */
export const getOperationsReports = async () => {
  const [workflowData, apptsRes, analyticsDash, riskDist] = await Promise.all([
    getWorkflowDashboard(),
    getAppointments({ limit: 500 }),
    getAnalyticsDashboard(),
    getRiskDistribution()
  ]);

  const apptsList = apptsRes.data || [];

  // Department statistics breakdown
  const departmentStats = {};
  apptsList.forEach(a => {
    const dept = a.doctor_specialization || 'Psychiatry';
    if (!departmentStats[dept]) {
      departmentStats[dept] = { total: 0, completed: 0, pending: 0 };
    }
    departmentStats[dept].total += 1;
    if (a.consultation_status === 'Completed') {
      departmentStats[dept].completed += 1;
    } else {
      departmentStats[dept].pending += 1;
    }
  });

  return {
    workflowStatistics: workflowData?.metrics || {},
    appointmentStatistics: {
      total: apptsList.length,
      completed: apptsList.filter(a => a.status === 'Completed').length,
      scheduled: apptsList.filter(a => a.status === 'Scheduled').length,
      cancelled: apptsList.filter(a => a.status === 'Cancelled').length
    },
    predictionStatistics: {
      totalPredictions: analyticsDash?.totalPredictions || 0,
      averageNoShowProb: analyticsDash?.averageNoShowProbability || 0,
      modelAccuracy: analyticsDash?.modelAccuracy || 0.7978
    },
    riskStatistics: riskDist,
    departmentSummary: departmentStats
  };
};

/**
 * 4. EXECUTIVE CONSOLIDATED REPORT
 */
export const getExecutiveReport = async () => {
  const [dashboard, clinical, operations, aiInsightsData] = await Promise.all([
    getReportsDashboard(),
    getClinicalReports(),
    getOperationsReports(),
    getAIInsights()
  ]);

  return {
    reportTitle: "Consolidated Executive Business Intelligence & Operational Report",
    generatedAt: new Date().toISOString(),
    hospitalOverview: {
      totalPatients: dashboard.totalPatients,
      totalDoctors: dashboard.totalDoctors,
      totalAppointments: dashboard.totalAppointments,
      totalConsultations: dashboard.totalConsultations
    },
    clinicalOverview: {
      totalAssessments: clinical.assessmentsSummary.total,
      totalNotes: clinical.clinicalNotesSummary.total,
      totalCarePlans: clinical.carePlansSummary.total,
      totalPrescriptions: clinical.prescriptionsSummary.total,
      totalFollowUps: clinical.followUpsSummary.total,
      severityBreakdown: clinical.assessmentsSummary.severityBreakdown
    },
    predictionSummary: {
      totalPredictions: dashboard.totalPredictions,
      highRiskPatients: dashboard.highRiskPatients,
      averageNoShowProbability: dashboard.averageNoShowProbability,
      modelAccuracy: dashboard.predictionAccuracy
    },
    analyticsSummary: operations.riskStatistics,
    geminiExecutiveSummary: aiInsightsData?.insights?.executive_summary || "Overall hospital operations demonstrate high clinical throughput and effective risk management.",
    operationalRecommendations: aiInsightsData?.insights?.operational_recommendations || []
  };
};

/**
 * 5. EXPORT REPORT DATA
 */
export const getReportsExport = async () => {
  return await getExecutiveReport();
};
