import api from './api';

/**
 * System Health Service
 * Calls GET /api/health
 */
export async function getSystemHealth() {
  const response = await api.get('/health');
  return response.data;
}
