import React, { useEffect, useState } from 'react';
import { checkHealth } from '../services/health.service';
import { Activity, ShieldCheck, WifiOff, Menu } from 'lucide-react';

export const Navbar = ({ onToggleSidebar }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [loading, setLoading] = useState(true);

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
        setLoading(false);
      }
    };

    verifyBackendConnection();
    // Poll health status every 30 seconds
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
        {/* Backend Connection Status Badge (Requirement 14) */}
        <div className="flex items-center gap-2 bg-[#0b0f19] border border-slate-800 px-3 py-1.5 rounded-full">
          {loading ? (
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

        {/* Duty Status Indicator */}
        <div className="hidden lg:flex items-center gap-2 text-xs text-slate-400 border-l border-slate-800 pl-4">
          <span className="px-2 py-0.5 bg-slate-800 text-slate-300 rounded text-[11px] font-mono">SPRINT 1 FOUNDATION</span>
        </div>
      </div>
    </header>
  );
};
