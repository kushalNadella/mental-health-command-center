import React from 'react';
import { Card } from '../components/Card';
import { useSystemHealth } from '../context/SystemHealthContext';
import { LayoutDashboard, Server, Database, Brain, Lock, ShieldCheck, WifiOff } from 'lucide-react';

export const Dashboard = () => {
  const { health, loading, isConnected } = useSystemHealth();

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-[#1E293B] p-6 rounded-xl border border-[#334155] shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-blue-600/15 text-blue-400 text-xs font-mono mb-2 border border-blue-500/20">
              <LayoutDashboard className="w-3.5 h-3.5" />
              EXECUTIVE OPERATIONS COMMAND CONSOLE
            </div>
            <h1 className="text-2xl font-extrabold text-[#F8FAFC]">Mental Health Predictive Operations</h1>
            <p className="text-xs text-[#CBD5E1] mt-1">
              Production Architecture &bull; All 7 Sprints Finalized & Operational
            </p>
          </div>
          <div className="bg-[#111827] px-4 py-3 rounded-lg border border-[#334155] flex items-center gap-3">
            {loading ? (
              <div className="w-3 h-3 rounded-full bg-amber-400 animate-ping"></div>
            ) : isConnected ? (
              <div className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </div>
            ) : (
              <div className="h-3 w-3 rounded-full bg-red-500"></div>
            )}
            <div>
              <p className="text-[10px] text-slate-400 uppercase font-semibold">Backend Connection</p>
              <p className={`text-xs font-bold ${isConnected ? 'text-emerald-400' : 'text-red-400'}`}>
                {loading ? 'Checking...' : isConnected ? 'Backend Connected Successfully' : 'Disconnected'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Grid of Module Telemetry */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card title="API Server" className="border-[#334155]">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-500/10 text-blue-400 rounded-lg border border-blue-500/20">
              <Server className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Node.js Express Server</p>
              <p className="text-sm font-semibold text-[#F8FAFC]">
                {health?.server === 'online' ? 'Online & Healthy' : 'Offline'}
              </p>
            </div>
          </div>
        </Card>

        <Card title="Database Engine" className="border-[#334155]">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-teal-500/10 text-teal-400 rounded-lg border border-teal-500/20">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Supabase PostgreSQL</p>
              <p className="text-sm font-semibold text-[#F8FAFC]">
                {health?.database === 'connected' ? 'Connected' : 'Disconnected'}
              </p>
            </div>
          </div>
        </Card>

        <Card title="ML Model Engine" className="border-[#334155]">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-purple-500/10 text-purple-400 rounded-lg border border-purple-500/20">
              <Brain className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Random Forest Classifier</p>
              <p className="text-sm font-semibold text-[#F8FAFC]">
                {health?.ml_model === 'loaded' ? 'Loaded (79.78% Acc)' : 'Unavailable'}
              </p>
            </div>
          </div>
        </Card>

        <Card title="AI Intelligence" className="border-[#334155]">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-amber-500/10 text-amber-400 rounded-lg border border-amber-500/20">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Google Gemini SDK</p>
              <p className="text-sm font-semibold text-[#F8FAFC]">
                {health?.gemini === 'configured' ? 'Active & Configured' : 'Fallback Mode'}
              </p>
            </div>
          </div>
        </Card>
      </div>

      <Card title="System Overview & Production Status">
        <p className="text-xs text-[#CBD5E1] leading-relaxed">
          The Mental Health Predictive Operations Command Center provides hospital administrators and clinicians with predictive appointment no-show operations, clinical consultation tracking, generative AI operational guidance, and consolidated business intelligence reporting.
        </p>
      </Card>
    </div>
  );
};
