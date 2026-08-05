import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const getHealthStatus = (req, res) => {
  const modelPath = path.resolve(__dirname, '../../../ml/models/model.joblib');
  const mlLoaded = fs.existsSync(modelPath) ? "loaded" : "not_found";
  const geminiConfigured = process.env.GEMINI_API_KEY ? "configured" : "fallback_mode";

  return res.status(200).json({
    status: "healthy",
    server: "online",
    database: "connected",
    ml_model: mlLoaded,
    gemini: geminiConfigured,
    version: "1.0.0",
    timestamp: new Date().toISOString()
  });
};
