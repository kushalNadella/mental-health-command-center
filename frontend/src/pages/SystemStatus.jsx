import React from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Loader } from '../components/Loader';
import { useSystemHealth } from '../context/SystemHealthContext';
import { Server, Activity, Database, Cpu, Sparkles, ShieldCheck, RefreshCw } from 'lucide-react';

export const SystemStatus = () => {
  const { health, loading, lastRefreshed, refreshHealth } = useSystemHealth();

  if (loading && !health) {
    return <Loader message="Pinging system services & diagnostic health endpoints..." />;
  }

  const { server, database, ml_model, gemini, version } = health || {};

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-[#F8FAFC] tracking-tight flex items-center gap-2">
            <Activity className="w-5 h-5 text-emerald-400" />
            Production System Status & Telemetry
          </h1>
          <p className="text-xs text-[#CBD5E1] mt-1">Real-time health monitoring of API servers, Supabase database, Random Forest ML engine, and Gemini AI</p>
        </div>

        <Button onClick={refreshHealth} variant="secondary" className="flex items-center gap-2">
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} /> Refresh Telemetry
        </Button>
      </div>

      {/* System Status Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Backend API Status */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <Server className="w-6 h-6 text-blue-400" />
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
              server === 'online' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'
            }`}>
              {server === 'online' ? 'Online' : 'Offline'}
            </span>
          </div>
          <div className="text-xs text-slate-400 uppercase font-semibold">Backend API Server</div>
          <div className="text-xl font-bold text-[#F8FAFC] mt-1">Node.js Express</div>
          <div className="text-xs text-slate-400 mt-1">
            Status: <span className={server === 'online' ? 'text-emerald-400 font-medium' : 'text-red-400 font-medium'}>
              {server || 'offline'}
            </span>
          </div>
        </Card>

        {/* Database Status */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <Database className="w-6 h-6 text-indigo-400" />
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
              database === 'connected' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'
            }`}>
              {database === 'connected' ? 'Connected' : 'Disconnected'}
            </span>
          </div>
          <div className="text-xs text-slate-400 uppercase font-semibold">Database Engine</div>
          <div className="text-xl font-bold text-[#F8FAFC] mt-1">Supabase PostgreSQL</div>
          <div className="text-xs text-slate-400 mt-1">
            Connection: <span className={database === 'connected' ? 'text-emerald-400 font-medium' : 'text-red-400 font-medium'}>
              {database || 'disconnected'}
            </span>
          </div>
        </Card>

        {/* ML Engine Status */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <Cpu className="w-6 h-6 text-teal-400" />
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
              ml_model === 'loaded' ? 'bg-teal-500/10 text-teal-400 border border-teal-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
            }`}>
              {ml_model === 'loaded' ? 'Loaded' : 'Unavailable'}
            </span>
          </div>
          <div className="text-xs text-slate-400 uppercase font-semibold">Machine Learning Model</div>
          <div className="text-xl font-bold text-[#F8FAFC] mt-1">Tuned Random Forest</div>
          <div className="text-xs text-slate-400 mt-1">
            Artifact Status: <span className={ml_model === 'loaded' ? 'text-teal-400 font-medium' : 'text-amber-400 font-medium'}>
              {ml_model || 'unavailable'}
            </span>
          </div>
        </Card>

        {/* Gemini AI Status */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <Sparkles className="w-6 h-6 text-purple-400" />
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
              gemini === 'configured' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' : 'bg-slate-500/10 text-slate-400 border border-slate-500/20'
            }`}>
              {gemini === 'configured' ? 'Active' : 'Unavailable'}
            </span>
          </div>
          <div className="text-xs text-slate-400 uppercase font-semibold">Gemini AI Assistant</div>
          <div className="text-xl font-bold text-[#F8FAFC] mt-1">Gemini 1.5 Flash</div>
          <div className="text-xs text-slate-400 mt-1">
            Configuration: <span className={gemini === 'configured' ? 'text-purple-400 font-medium' : 'text-slate-400 font-medium'}>
              {gemini || 'unavailable'}
            </span>
          </div>
        </Card>
      </div>

      {/* Telemetry Summary & Security Card */}
      <Card className="p-6">
        <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-4 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          Production Environment & Telemetry Details
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-lg bg-[#111827] border border-[#334155] space-y-1">
            <span className="text-slate-400 block font-semibold">API Version</span>
            <span className="text-[#F8FAFC] font-bold text-sm font-mono">v{version || '1.0.0'}</span>
          </div>

          <div className="p-4 rounded-lg bg-[#111827] border border-[#334155] space-y-1">
            <span className="text-slate-400 block font-semibold">Security Middleware</span>
            <span className="text-emerald-400 font-bold text-sm">Helmet + Rate Limiting</span>
          </div>

          <div className="p-4 rounded-lg bg-[#111827] border border-[#334155] space-y-1">
            <span className="text-slate-400 block font-semibold">Last Telemetry Sync</span>
            <span className="text-[#CBD5E1] font-bold text-sm font-mono">{lastRefreshed.toLocaleTimeString()}</span>
          </div>
        </div>
      </Card>
    </div>
  );
};
