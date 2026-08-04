import api from './api';

export const getAssessments = async (params = {}) => {
  const response = await api.get('/assessments', { params });
  return response.data;
};

export const getAssessmentById = async (id) => {
  const response = await api.get(`/assessments/${id}`);
  return response.data;
};

export const createAssessment = async (data) => {
  const response = await api.post('/assessments', data);
  return response.data;
};

export const updateAssessment = async (id, data) => {
  const response = await api.put(`/assessments/${id}`, data);
  return response.data;
};

export const deleteAssessment = async (id) => {
  const response = await api.delete(`/assessments/${id}`);
  return response.data;
};
