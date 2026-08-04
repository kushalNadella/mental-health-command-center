import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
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
import { WorkflowQueue } from '../pages/WorkflowQueue';
import { Reports } from '../pages/Reports';
import { Notifications } from '../pages/Notifications';
import { UserManagement } from '../pages/UserManagement';
import { Settings } from '../pages/Settings';
import { NotFound } from '../pages/NotFound';

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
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
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="patients" element={<Patients />} />
            <Route path="doctors" element={<Doctors />} />
            <Route path="appointments" element={<Appointments />} />
            <Route path="assessments" element={<Assessments />} />
            <Route path="clinical-notes" element={<ClinicalNotes />} />
            <Route path="care-plans" element={<CarePlans />} />
            <Route path="prescriptions" element={<Prescriptions />} />
            <Route path="follow-ups" element={<FollowUps />} />
            <Route path="workflow-queue" element={<WorkflowQueue />} />
            <Route path="reports" element={<Reports />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="user-management" element={<UserManagement />} />
            <Route path="settings" element={<Settings />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
};
