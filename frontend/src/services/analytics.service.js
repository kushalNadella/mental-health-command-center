import api from './api';

export const getAnalyticsDashboard = async () => {
  const response = await api.get('/analytics/dashboard');
  return response.data;
};

export const getRiskDistribution = async () => {
  const response = await api.get('/analytics/risk-distribution');
  return response.data;
};

export const getTrends = async () => {
  const response = await api.get('/analytics/trends');
  return response.data;
};

export const getAIInsights = async () => {
  const response = await api.get('/analytics/insights');
  return response.data;
};

export const getAnalyticsReport = async () => {
  const response = await api.get('/analytics/report');
  return response.data;
};
