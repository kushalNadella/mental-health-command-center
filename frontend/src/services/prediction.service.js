import api from './api';

export const trainModel = async () => {
  const response = await api.post('/prediction/train');
  return response.data;
};

export const predictNoShow = async (data) => {
  const response = await api.post('/prediction/predict', data);
  return response.data;
};

export const getModelInfo = async () => {
  const response = await api.get('/prediction/model-info');
  return response.data;
};

export const getPredictionHistory = async () => {
  const response = await api.get('/prediction/history');
  return response.data;
};
