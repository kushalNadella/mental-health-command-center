import api from './api';

export const getWorkflowDashboard = async () => {
  const response = await api.get('/workflow/dashboard');
  return response.data;
};

export const getPatientProfile = async (patientId) => {
  const response = await api.get(`/workflow/patient/${patientId}`);
  return response.data;
};

export const getPatientTimeline = async (patientId) => {
  const response = await api.get(`/workflow/timeline/${patientId}`);
  return response.data;
};

export const getConsultationSummary = async (appointmentId) => {
  const response = await api.get(`/workflow/summary/${appointmentId}`);
  return response.data;
};

export const getWorkflowProgress = async (appointmentId) => {
  const response = await api.get(`/workflow/progress/${appointmentId}`);
  return response.data;
};
