/**
 * Google Gemini AI SDK Placeholder
 * Sprint 1 Foundation - Service Placeholder Only
 */

export const geminiConfig = {
  apiKey: process.env.GEMINI_API_KEY || 'placeholder_gemini_api_key',
  model: 'gemini-1.5-pro',
  status: 'Placeholder configured (AI engine not enabled in Sprint 1)'
};

export const getGeminiClient = () => {
  console.log('[Gemini AI Placeholder] AI Client initialized (Sprint 1 placeholder)');
  return geminiConfig;
};
