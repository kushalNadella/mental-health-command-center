import React, { useEffect, useState } from 'react';
import { checkHealth } from '../services/health.service';
import { useAuth } from '../context/AuthContext';
import { Activity, ShieldCheck, WifiOff, Menu, LogOut, User } from 'lucide-react';

export const Navbar = ({ onToggleSidebar }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [loadingHealth, setLoadingHealth] = useState(true);
  const { user, isAuthenticated, logout } = useAuth();

  useEffect(() => {
    const verifyBackendConnection = async () => {
      try {
        const res = await checkHealth();
        if (res && res.status === 'running') {
          setIsConnected(true);
        } else {
          setIsConnected(false);
        }
      } catch (err) {
        setIsConnected(false);
      } finally {
        setLoadingHealth(false);
      }
    };

    verifyBackendConnection();
    const interval = setInterval(verifyBackendConnection, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="h-16 bg-[#131b2e]/90 backdrop-blur-md border-b border-slate-800 px-4 md:px-6 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 md:hidden transition-colors"
          aria-label="Toggle navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-blue-600/20 rounded-lg border border-blue-500/30">
            <Activity className="w-5 h-5 text-blue-400" />
          </div>
          <span className="font-bold text-slate-100 text-sm md:text-base tracking-tight hidden sm:inline">
            Mental Health Command Center
          </span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Backend Connection Status Badge */}
        <div className="flex items-center gap-2 bg-[#0b0f19] border border-slate-800 px-3 py-1.5 rounded-full">
          {loadingHealth ? (
            <div className="w-2 h-2 rounded-full bg-yellow-400 animate-ping" />
          ) : isConnected ? (
            <>
              <div className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </div>
              <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                Backend Connected Successfully
              </span>
            </>
          ) : (
            <>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
              <span className="text-xs font-semibold text-red-400 flex items-center gap-1">
                <WifiOff className="w-3.5 h-3.5" />
                Backend Offline
              </span>
            </>
          )}
        </div>

        {/* Authenticated User Menu & Logout */}
        {isAuthenticated && user ? (
          <div className="flex items-center gap-3 border-l border-slate-800 pl-4">
            <div className="hidden sm:flex flex-col text-right">
              <span className="text-xs font-semibold text-slate-200">{user.name || user.email}</span>
              <span className="text-[10px] font-mono text-blue-400 tracking-wide uppercase">
                {user.role || 'OPERATOR'}
              </span>
            </div>

            <button
              onClick={logout}
              className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 border border-transparent hover:border-red-500/20 rounded-lg transition-all flex items-center gap-1.5 text-xs font-medium"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden md:inline">Logout</span>
            </button>
          </div>
        ) : null}
      </div>
    </header>
  );
};
