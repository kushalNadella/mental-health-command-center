import api from './api';

export const getReportsDashboard = async () => {
  const response = await api.get('/reports/dashboard');
  return response.data;
};

export const getClinicalReports = async () => {
  const response = await api.get('/reports/clinical');
  return response.data;
};

export const getOperationsReports = async () => {
  const response = await api.get('/reports/operations');
  return response.data;
};

export const getExecutiveReport = async () => {
  const response = await api.get('/reports/executive');
  return response.data;
};

export const getReportsExport = async () => {
  const response = await api.get('/reports/export');
  return response.data;
};
