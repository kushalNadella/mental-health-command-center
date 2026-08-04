import React from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSystemHealth } from '../context/SystemHealthContext';
import { ShieldCheck, WifiOff, Menu, LogOut, Search, Bell, ChevronRight } from 'lucide-react';

const routeTitleMap = {
  '/dashboard': { title: 'Executive Overview', section: 'Overview' },
  '/patients': { title: 'Patient Records', section: 'Master Data' },
  '/doctors': { title: 'Doctor Roster', section: 'Master Data' },
  '/appointments': { title: 'Appointments Schedule', section: 'Master Data' },
  '/assessments': { title: 'Clinical Assessments', section: 'Clinical Consultation' },
  '/clinical-notes': { title: 'Clinical Notes', section: 'Clinical Consultation' },
  '/care-plans': { title: 'Care Plans', section: 'Clinical Consultation' },
  '/prescriptions': { title: 'Prescriptions List', section: 'Clinical Consultation' },
  '/follow-ups': { title: 'Follow-Ups Schedule', section: 'Clinical Consultation' },
  '/workflow-dashboard': { title: 'Workflow Dashboard', section: 'Clinical Workflow' },
  '/patient-profile': { title: 'Patient Profile', section: 'Clinical Workflow' },
  '/patient-timeline': { title: 'Patient Timeline', section: 'Clinical Workflow' },
  '/consultation-summary': { title: 'Consultation Summary', section: 'Clinical Workflow' },
  '/prediction-dashboard': { title: 'AI Prediction Dashboard', section: 'AI Operations' },
  '/predict': { title: 'Run Risk Prediction', section: 'AI Operations' },
  '/train-model': { title: 'Train ML Model', section: 'AI Operations' },
  '/prediction-history': { title: 'Prediction History', section: 'AI Operations' },
  '/model-info': { title: 'Model Information', section: 'AI Operations' },
  '/analytics-dashboard': { title: 'Analytics Dashboard', section: 'AI Analytics' },
  '/risk-analytics': { title: 'Risk Analytics', section: 'AI Analytics' },
  '/ai-insights': { title: 'AI Insights', section: 'AI Analytics' },
  '/prediction-report': { title: 'Prediction Report', section: 'AI Analytics' },
  '/reports-dashboard': { title: 'Reports Dashboard', section: 'Reports & BI' },
  '/clinical-reports': { title: 'Clinical Reports', section: 'Reports & BI' },
  '/operations-reports': { title: 'Operations Reports', section: 'Reports & BI' },
  '/executive-report': { title: 'Executive Report', section: 'Reports & BI' },
  '/system-status': { title: 'System Status', section: 'System' },
  '/settings': { title: 'System Settings', section: 'System' },
};

export const Navbar = ({ onToggleSidebar }) => {
  const location = useLocation();
  const { isConnected, loading: loadingHealth } = useSystemHealth();
  const { user, isAuthenticated, logout } = useAuth();

  const currentRouteInfo = routeTitleMap[location.pathname] || {
    title: 'Command Console',
    section: 'Overview'
  };

  return (
    <header className="h-16 bg-[#111827] border-b border-[#334155] px-4 md:px-6 flex items-center justify-between sticky top-0 z-30 shadow-xs">
      {/* Left: Mobile Toggle, Breadcrumb & Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-[#1E293B] md:hidden transition-colors"
          aria-label="Toggle navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          {/* Breadcrumb */}
          <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-400 font-medium">
            <span>Hospital Operations</span>
            <ChevronRight className="w-3 h-3 text-slate-600" />
            <span className="text-slate-300">{currentRouteInfo.section}</span>
            <ChevronRight className="w-3 h-3 text-slate-600" />
            <span className="text-[#F8FAFC] font-semibold">{currentRouteInfo.title}</span>
          </div>
          <h2 className="text-sm md:text-base font-bold text-[#F8FAFC] tracking-tight sm:hidden">
            {currentRouteInfo.title}
          </h2>
        </div>
      </div>

      {/* Right: Search, Notifications, Health Badge & User Profile */}
      <div className="flex items-center gap-3 md:gap-4">
        {/* Search Bar */}
        <div className="hidden lg:flex items-center gap-2 bg-[#1E293B] border border-[#334155] px-3 py-1.5 rounded-lg text-xs w-56 text-slate-300 focus-within:ring-2 focus-within:ring-blue-500/30 transition-all">
          <Search className="w-3.5 h-3.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search patients, doctors..."
            className="bg-transparent border-none outline-none w-full text-[#F8FAFC] placeholder-slate-500"
          />
        </div>

        {/* Notifications Icon */}
        <button className="relative p-2 text-slate-400 hover:text-white hover:bg-[#1E293B] rounded-lg transition-colors">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-500"></span>
        </button>

        {/* Backend Connection Status Badge */}
        <div className="flex items-center gap-2 bg-[#1E293B] border border-[#334155] px-3 py-1.5 rounded-full">
          {loadingHealth ? (
            <div className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          ) : isConnected ? (
            <>
              <div className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </div>
              <span className="text-xs font-medium text-emerald-400 hidden sm:flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                Backend Connected Successfully
              </span>
            </>
          ) : (
            <>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              <span className="text-xs font-medium text-red-400 flex items-center gap-1">
                <WifiOff className="w-3.5 h-3.5" />
                Backend Offline
              </span>
            </>
          )}
        </div>

        {/* User Profile */}
        {isAuthenticated && user ? (
          <div className="flex items-center gap-3 border-l border-[#334155] pl-3 md:pl-4">
            <div className="w-8 h-8 rounded-full bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 font-bold text-xs">
              {(user.name || user.email || 'A')[0].toUpperCase()}
            </div>
            <div className="hidden md:flex flex-col text-left">
              <span className="text-xs font-semibold text-[#F8FAFC] leading-tight">{user.name || user.email}</span>
              <span className="text-[10px] font-medium text-blue-400 uppercase tracking-wider">
                {user.role || 'Administrator'}
              </span>
            </div>

            <button
              onClick={logout}
              className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : null}
      </div>
    </header>
  );
};
