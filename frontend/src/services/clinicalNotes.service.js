import api from './api';

export const getClinicalNotes = async (params = {}) => {
  const response = await api.get('/clinical-notes', { params });
  return response.data;
};

export const getClinicalNoteById = async (id) => {
  const response = await api.get(`/clinical-notes/${id}`);
  return response.data;
};

export const createClinicalNote = async (data) => {
  const response = await api.post('/clinical-notes', data);
  return response.data;
};

export const updateClinicalNote = async (id, data) => {
  const response = await api.put(`/clinical-notes/${id}`, data);
  return response.data;
};

export const deleteClinicalNote = async (id) => {
  const response = await api.delete(`/clinical-notes/${id}`);
  return response.data;
};
