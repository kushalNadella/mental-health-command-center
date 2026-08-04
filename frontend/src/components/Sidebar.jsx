import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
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
  FileBarChart,
  Server,
  Settings as SettingsIcon,
  ChevronDown,
  ChevronRight,
  LogOut,
  X,
  Cross
} from 'lucide-react';

const navSections = [
  {
    title: 'OVERVIEW',
    collapsible: false,
    items: [
      { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard }
    ]
  },
  {
    title: 'MASTER DATA',
    collapsible: true,
    defaultOpen: true,
    items: [
      { name: 'Patients', path: '/patients', icon: Users },
      { name: 'Doctors', path: '/doctors', icon: Stethoscope },
      { name: 'Appointments', path: '/appointments', icon: Calendar }
    ]
  },
  {
    title: 'CLINICAL CONSULTATION',
    collapsible: true,
    defaultOpen: true,
    items: [
      { name: 'Assessments', path: '/assessments', icon: ClipboardList },
      { name: 'Clinical Notes', path: '/clinical-notes', icon: FileText },
      { name: 'Care Plans', path: '/care-plans', icon: HeartPulse },
      { name: 'Prescriptions', path: '/prescriptions', icon: Pill },
      { name: 'Follow Ups', path: '/follow-ups', icon: CalendarCheck }
    ]
  },
  {
    title: 'CLINICAL WORKFLOW',
    collapsible: true,
    defaultOpen: true,
    items: [
      { name: 'Workflow Dashboard', path: '/workflow-dashboard', icon: Activity },
      { name: 'Patient Timeline', path: '/patient-timeline', icon: GitCommit },
      { name: 'Consultation Summary', path: '/consultation-summary', icon: FileCheck }
    ]
  },
  {
    title: 'AI PREDICTIVE OPERATIONS',
    collapsible: true,
    defaultOpen: true,
    items: [
      { name: 'Prediction Dashboard', path: '/prediction-dashboard', icon: BrainCircuit },
      { name: 'Run Prediction', path: '/predict', icon: Zap },
      { name: 'Train Model', path: '/train-model', icon: Sliders },
      { name: 'Prediction History', path: '/prediction-history', icon: History },
      { name: 'Model Information', path: '/model-info', icon: Cpu }
    ]
  },
  {
    title: 'AI ANALYTICS',
    collapsible: true,
    defaultOpen: true,
    items: [
      { name: 'Analytics Dashboard', path: '/analytics-dashboard', icon: LineChart },
      { name: 'Risk Analytics', path: '/risk-analytics', icon: PieChart },
      { name: 'AI Insights', path: '/ai-insights', icon: Sparkles },
      { name: 'Prediction Report', path: '/prediction-report', icon: FileText }
    ]
  },
  {
    title: 'REPORTS & BUSINESS INTELLIGENCE',
    collapsible: true,
    defaultOpen: true,
    items: [
      { name: 'Reports Dashboard', path: '/reports-dashboard', icon: FileBarChart },
      { name: 'Clinical Reports', path: '/clinical-reports', icon: HeartPulse },
      { name: 'Operations Reports', path: '/operations-reports', icon: Activity },
      { name: 'Executive Report', path: '/executive-report', icon: Sparkles }
    ]
  },
  {
    title: 'SYSTEM',
    collapsible: true,
    defaultOpen: true,
    items: [
      { name: 'System Status', path: '/system-status', icon: Server },
      { name: 'Settings', path: '/settings', icon: SettingsIcon }
    ]
  }
];

export const Sidebar = ({ isOpen, onClose }) => {
  const { logout } = useAuth();
  const [openSections, setOpenSections] = useState({
    'MASTER DATA': true,
    'CLINICAL CONSULTATION': true,
    'CLINICAL WORKFLOW': true,
    'AI PREDICTIVE OPERATIONS': true,
    'AI ANALYTICS': true,
    'REPORTS & BUSINESS INTELLIGENCE': true,
    'SYSTEM': true
  });

  const toggleSection = (title) => {
    setOpenSections(prev => ({
      ...prev,
      [title]: !prev[title]
    }));
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs z-40 md:hidden"
        />
      )}

      <aside
        className={`fixed md:static top-0 left-0 bottom-0 z-50 w-64 bg-[#111827] border-r border-[#334155] flex flex-col justify-between transition-transform duration-300 ease-in-out shadow-sm ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div>
          {/* Header Brand */}
          <div className="h-16 px-6 flex items-center justify-between border-b border-[#334155] bg-[#111827]">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-[#2563EB] flex items-center justify-center text-white font-bold shadow-xs">
                <Cross className="w-4 h-4" />
              </div>
              <div>
                <span className="font-extrabold text-[#F8FAFC] text-sm tracking-tight block leading-none">
                  HEALTH COMMAND
                </span>
                <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest block mt-0.5">
                  Enterprise SaaS
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1 text-slate-400 hover:text-white rounded md:hidden"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="p-3 space-y-4 overflow-y-auto max-h-[calc(100vh-130px)]">
            {navSections.map((section) => {
              const isOpenSection = openSections[section.title] !== false;

              return (
                <div key={section.title} className="space-y-1">
                  {section.collapsible ? (
                    <button
                      onClick={() => toggleSection(section.title)}
                      className="w-full px-2 py-1 flex items-center justify-between text-[11px] font-bold text-slate-400 uppercase tracking-wider hover:text-slate-200 transition-colors"
                    >
                      <span>{section.title}</span>
                      {isOpenSection ? (
                        <ChevronDown className="w-3 h-3 text-slate-500" />
                      ) : (
                        <ChevronRight className="w-3 h-3 text-slate-500" />
                      )}
                    </button>
                  ) : (
                    <p className="px-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                      {section.title}
                    </p>
                  )}

                  {(isOpenSection || !section.collapsible) && (
                    <div className="space-y-0.5">
                      {section.items.map((item) => {
                        const Icon = item.icon;
                        return (
                          <NavLink
                            key={item.path}
                            to={item.path}
                            onClick={onClose}
                            className={({ isActive }) =>
                              `flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-150 ${
                                isActive
                                  ? 'bg-[#2563EB]/15 text-blue-400 font-semibold border-l-3 border-[#2563EB]'
                                  : 'text-[#CBD5E1] hover:text-white hover:bg-[#1E293B]'
                              }`
                            }
                          >
                            <Icon className="w-4 h-4 shrink-0" />
                            <span>{item.name}</span>
                          </NavLink>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>

        {/* Footer Logout & User Info */}
        <div className="p-3 border-t border-[#334155] bg-[#111827]">
          <button
            onClick={logout}
            className="w-full px-3 py-2 rounded-lg text-xs font-semibold text-slate-300 hover:text-red-400 hover:bg-red-500/10 flex items-center gap-2 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
};
