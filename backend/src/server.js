import express from 'express';
import cors from 'cors';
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

const app = express();
const PORT = process.env.PORT || 5000;

const corsOptions = {
  origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  credentials: true,
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
app.use(express.json());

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
app.use('/', authRoutes);

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Cannot ${req.method} ${req.originalUrl}`
  });
});

// Centralized Error Handler
app.use(errorHandler);

// Start Server
app.listen(PORT, () => {
  console.log(`[Command Center API] Server running on port ${PORT}`);
  console.log(`[Health Endpoint] http://localhost:${PORT}/api/health`);
});

export default app;
