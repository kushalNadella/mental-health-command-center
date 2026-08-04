import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { SystemHealthProvider } from '../context/SystemHealthContext';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { AppLayout } from '../layouts/AppLayout';
import { Login } from '../pages/Login';
import { Dashboard } from '../pages/Dashboard';
import { Patients } from '../pages/Patients';
import { Doctors } from '../pages/Doctors';
import { Appointments } from '../pages/Appointments';
import { Assessments } from '../pages/Assessments';
import { ClinicalNotes } from '../pages/ClinicalNotes';
import { CarePlans } from '../pages/CarePlans';
import { Prescriptions } from '../pages/Prescriptions';
import { FollowUps } from '../pages/FollowUps';
import { WorkflowDashboard } from '../pages/WorkflowDashboard';
import { PatientProfile } from '../pages/PatientProfile';
import { PatientTimeline } from '../pages/PatientTimeline';
import { ConsultationSummary } from '../pages/ConsultationSummary';
import { PredictionDashboard } from '../pages/PredictionDashboard';
import { PredictNoShow } from '../pages/PredictNoShow';
import { TrainModel } from '../pages/TrainModel';
import { PredictionHistory } from '../pages/PredictionHistory';
import { ModelInfo } from '../pages/ModelInfo';
import { AnalyticsDashboard } from '../pages/AnalyticsDashboard';
import { RiskAnalytics } from '../pages/RiskAnalytics';
import { AIInsights } from '../pages/AIInsights';
import { PredictionReport } from '../pages/PredictionReport';
import { ReportsDashboard } from '../pages/ReportsDashboard';
import { ClinicalReports } from '../pages/ClinicalReports';
import { OperationsReports } from '../pages/OperationsReports';
import { ExecutiveReport } from '../pages/ExecutiveReport';
import { SystemStatus } from '../pages/SystemStatus';
import { Settings } from '../pages/Settings';
import { Error404 } from '../pages/Error404';

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <SystemHealthProvider>
          <Routes>
            {/* Public Authentication Route */}
            <Route path="/login" element={<Login />} />

            {/* Protected Console Routes */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <AppLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/system-status" replace />} />
              <Route path="system-status" element={<SystemStatus />} />
              <Route path="settings" element={<Settings />} />
              <Route path="reports-dashboard" element={<ReportsDashboard />} />
              <Route path="clinical-reports" element={<ClinicalReports />} />
              <Route path="operations-reports" element={<OperationsReports />} />
              <Route path="executive-report" element={<ExecutiveReport />} />
              <Route path="analytics-dashboard" element={<AnalyticsDashboard />} />
              <Route path="risk-analytics" element={<RiskAnalytics />} />
              <Route path="ai-insights" element={<AIInsights />} />
              <Route path="prediction-report" element={<PredictionReport />} />
              <Route path="prediction-dashboard" element={<PredictionDashboard />} />
              <Route path="predict" element={<PredictNoShow />} />
              <Route path="train-model" element={<TrainModel />} />
              <Route path="prediction-history" element={<PredictionHistory />} />
              <Route path="model-info" element={<ModelInfo />} />
              <Route path="workflow-dashboard" element={<WorkflowDashboard />} />
              <Route path="patient-profile" element={<PatientProfile />} />
              <Route path="patient-timeline" element={<PatientTimeline />} />
              <Route path="consultation-summary" element={<ConsultationSummary />} />
              <Route path="consultation-summary/:appointmentId" element={<ConsultationSummary />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="patients" element={<Patients />} />
              <Route path="doctors" element={<Doctors />} />
              <Route path="appointments" element={<Appointments />} />
              <Route path="assessments" element={<Assessments />} />
              <Route path="clinical-notes" element={<ClinicalNotes />} />
              <Route path="care-plans" element={<CarePlans />} />
              <Route path="prescriptions" element={<Prescriptions />} />
              <Route path="follow-ups" element={<FollowUps />} />
              <Route path="reports" element={<Navigate to="/reports-dashboard" replace />} />
              <Route path="*" element={<Error404 />} />
            </Route>
          </Routes>
        </SystemHealthProvider>
      </AuthProvider>
    </BrowserRouter>
  );
};
