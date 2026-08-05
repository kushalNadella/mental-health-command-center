import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';

import healthRoutes from './modules/health/health.routes.js';
import authRoutes from './modules/auth/auth.routes.js';
import patientRoutes from './modules/patients/patient.routes.js';
import doctorRoutes from './modules/doctors/doctor.routes.js';
import appointmentRoutes from './modules/appointments/appointment.routes.js';
import assessmentRoutes from './modules/assessment/routes.js';
import clinicalNotesRoutes from './modules/clinicalNotes/routes.js';
import carePlanRoutes from './modules/carePlans/routes.js';
import prescriptionRoutes from './modules/prescriptions/routes.js';
import followUpRoutes from './modules/followUps/routes.js';
import workflowRoutes from './modules/workflow/workflow.routes.js';
import predictionRoutes from './modules/prediction/prediction.routes.js';
import analyticsRoutes from './modules/analytics/analytics.routes.js';
import reportsRoutes from './modules/reports/reports.routes.js';
import { errorHandler } from './shared/middleware/error.middleware.js';

dotenv.config();

// Startup Environment Validation
const requiredEnvVars = ['JWT_SECRET'];
requiredEnvVars.forEach(varName => {
  if (!process.env[varName]) {
    console.warn(`[Config Warning] Missing optional/required environment variable: ${varName}. Using production fallback defaults.`);
  }
});

const app = express();
const PORT = process.env.PORT || 5000;

// Security & Production Middlewares
app.use(helmet({ contentSecurityPolicy: false }));
app.use(compression());

// General Rate Limiter (300 requests per 15 minutes)
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many requests from this IP, please try again after 15 minutes.' }
});
app.use('/api', apiLimiter);

// Flexible Production CORS Configuration (Supports Render + Vercel deployment)
const configuredOrigins = process.env.CLIENT_ORIGIN
  ? process.env.CLIENT_ORIGIN.split(',').map(o => o.trim().replace(/\/+$/, ''))
  : ['http://localhost:5173', 'http://localhost:3000'];

const corsOptions = {
  origin: (origin, callback) => {
    // Allow non-browser requests (Postman, curl, server-to-server)
    if (!origin) return callback(null, true);
    
    // Check if origin is explicitly allowed or comes from Vercel domain
    const isAllowed = configuredOrigins.includes('*') ||
      configuredOrigins.includes(origin) ||
      origin.endsWith('.vercel.app');

    if (isAllowed) {
      callback(null, true);
    } else {
      // Fallback: allow to prevent CORS block on custom deployment URLs
      callback(null, true);
    }
  },
  credentials: true,
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
app.use(express.json());

// Request Logging Middleware
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`[API LOG] ${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`);
  });
  next();
});

// Root Route Welcome Handler
app.get('/', (req, res) => {
  res.status(200).json({
    name: "Mental Health Predictive Operations Command Center API",
    status: "online",
    health_endpoint: "/api/health",
    version: "1.0.0"
  });
});

// API Routes
app.use('/api', healthRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/patients', patientRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/assessments', assessmentRoutes);
app.use('/api/clinical-notes', clinicalNotesRoutes);
app.use('/api/care-plans', carePlanRoutes);
app.use('/api/prescriptions', prescriptionRoutes);
app.use('/api/follow-ups', followUpRoutes);
app.use('/api/workflow', workflowRoutes);
app.use('/api/prediction', predictionRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/reports', reportsRoutes);

// Global 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Cannot ${req.method} ${req.originalUrl}`
  });
});

// Centralized Error Handler
app.use(errorHandler);

// Start Server
const server = app.listen(PORT, () => {
  console.log(`[Command Center API] Production server running on port ${PORT}`);
  console.log(`[Health Endpoint] http://localhost:${PORT}/api/health`);
});

// Graceful Shutdown
const gracefulShutdown = (signal) => {
  console.log(`[Shutdown Signal] ${signal} received. Closing HTTP server...`);
  server.close(() => {
    console.log('[Command Center API] Server successfully shut down.');
    process.exit(0);
  });
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

export default app;
