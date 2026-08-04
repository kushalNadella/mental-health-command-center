import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Stethoscope,
  Calendar,
  ClipboardList,
  FileText,
  HeartPulse,
  Pill,
  CalendarCheck,
  Activity,
  User,
  GitCommit,
  FileCheck,
  BrainCircuit,
  Zap,
  Sliders,
  History,
  Cpu,
  LineChart,
  PieChart,
  Sparkles,
  GitPullRequest,
  FileBarChart,
  Bell,
  Settings,
  X
} from 'lucide-react';

const reportsNavItems = [
  { name: 'Reports Dashboard', path: '/reports-dashboard', icon: FileBarChart },
  { name: 'Clinical Reports', path: '/clinical-reports', icon: HeartPulse },
  { name: 'Operations Reports', path: '/operations-reports', icon: Activity },
  { name: 'Executive Report', path: '/executive-report', icon: Sparkles },
];

const analyticsNavItems = [
  { name: 'Analytics Dashboard', path: '/analytics-dashboard', icon: LineChart },
  { name: 'Risk Analytics', path: '/risk-analytics', icon: PieChart },
  { name: 'AI Insights', path: '/ai-insights', icon: Sparkles },
  { name: 'Prediction Report', path: '/prediction-report', icon: FileText },
];

const aiNavItems = [
  { name: 'AI Prediction Dashboard', path: '/prediction-dashboard', icon: BrainCircuit },
  { name: 'Run Risk Prediction', path: '/predict', icon: Zap },
  { name: 'Train ML Model', path: '/train-model', icon: Sliders },
  { name: 'Prediction History', path: '/prediction-history', icon: History },
  { name: 'Model Information', path: '/model-info', icon: Cpu },
];

const workflowNavItems = [
  { name: 'Workflow Dashboard', path: '/workflow-dashboard', icon: Activity },
  { name: 'Patient Profiles', path: '/patient-profile', icon: User },
  { name: 'Patient Timeline', path: '/patient-timeline', icon: GitCommit },
  { name: 'Consultation Summary', path: '/consultation-summary', icon: FileCheck },
];

const consultationNavItems = [
  { name: 'Assessments', path: '/assessments', icon: ClipboardList },
  { name: 'Clinical Notes', path: '/clinical-notes', icon: FileText },
  { name: 'Care Plans', path: '/care-plans', icon: HeartPulse },
  { name: 'Prescriptions', path: '/prescriptions', icon: Pill },
  { name: 'Follow-Ups', path: '/follow-ups', icon: CalendarCheck },
];

const mainNavItems = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Patients', path: '/patients', icon: Users },
  { name: 'Doctors', path: '/doctors', icon: Stethoscope },
  { name: 'Appointments', path: '/appointments', icon: Calendar },
];

const secondaryNavItems = [
  { name: 'Workflow Queue', path: '/workflow-queue', icon: GitPullRequest },
  { name: 'Notifications', path: '/notifications', icon: Bell },
  { name: 'User Management', path: '/user-management', icon: Users },
  { name: 'Settings', path: '/settings', icon: Settings },
];

export const Sidebar = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
        />
      )}

      <aside
        className={`fixed md:static top-0 left-0 bottom-0 z-50 w-64 bg-[#0b0f19] border-r border-slate-800 flex flex-col justify-between transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div>
          {/* Header */}
          <div className="h-16 px-6 flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="font-bold text-slate-100 text-sm tracking-wider uppercase">COMMAND CENTER</span>
            </div>
            <button
              onClick={onClose}
              className="p-1 text-slate-400 hover:text-white rounded md:hidden"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-6 overflow-y-auto max-h-[calc(100vh-140px)]">
            <div>
              <p className="px-3 text-[10px] font-bold text-emerald-400 uppercase tracking-wider mb-2">
                REPORTS & BI (SPRINT 6)
              </p>
              <div className="space-y-1">
                {reportsNavItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                          isActive
                            ? 'bg-emerald-600/10 text-emerald-400 border border-emerald-500/20 shadow-sm'
                            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                        }`
                      }
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.name}</span>
                    </NavLink>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="px-3 text-[10px] font-bold text-indigo-400 uppercase tracking-wider mb-2">
                AI ANALYTICS (SPRINT 5B)
              </p>
              <div className="space-y-1">
                {analyticsNavItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                          isActive
                            ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20 shadow-sm'
                            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                        }`
                      }
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.name}</span>
                    </NavLink>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="px-3 text-[10px] font-bold text-blue-400 uppercase tracking-wider mb-2">
                AI PREDICTIVE OPERATIONS (SPRINT 5A)
              </p>
              <div className="space-y-1">
                {aiNavItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                          isActive
                            ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20 shadow-sm'
                            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                        }`
                      }
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.name}</span>
                    </NavLink>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                CLINICAL WORKFLOW (SPRINT 4B)
              </p>
              <div className="space-y-1">
                {workflowNavItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                          isActive
                            ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20 shadow-sm'
                            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                        }`
                      }
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.name}</span>
                    </NavLink>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                CLINICAL CONSULTATION (SPRINT 4A)
              </p>
              <div className="space-y-1">
                {consultationNavItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                          isActive
                            ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20 shadow-sm'
                            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                        }`
                      }
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.name}</span>
                    </NavLink>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                CORE DATA & CRUD (SPRINT 3)
              </p>
              <div className="space-y-1">
                {mainNavItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                          isActive
                            ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20 shadow-sm'
                            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                        }`
                      }
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.name}</span>
                    </NavLink>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                SYSTEM OPERATIONS
              </p>
              <div className="space-y-1">
                {secondaryNavItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                          isActive
                            ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20 shadow-sm'
                            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                        }`
                      }
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.name}</span>
                    </NavLink>
                  );
                })}
              </div>
            </div>
          </nav>
        </div>

        {/* Footer info */}
        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Sprint 6 Reporting & BI</span>
            <span className="text-emerald-400 font-mono">v6.0.0</span>
          </div>
        </div>
      </aside>
    </>
  );
};
