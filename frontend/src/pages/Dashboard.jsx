import React, { useEffect, useState } from 'react';
import { Card } from '../components/Card';
import { checkHealth } from '../services/health.service';
import { LayoutDashboard, CheckCircle2, Server, Database, Brain, Lock } from 'lucide-react';

export const Dashboard = () => {
  const [health, setHealth] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkHealth()
      .then(data => setHealth(data))
      .catch(err => setHealth({ status: 'offline', error: err.message }))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-blue-900/40 via-slate-900 to-indigo-900/30 p-6 rounded-xl border border-blue-500/20 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-blue-500/10 text-blue-400 text-xs font-mono mb-2 border border-blue-500/20">
              <LayoutDashboard className="w-3.5 h-3.5" />
              SYSTEM MODULE: DASHBOARD (PLACEHOLDER)
            </div>
            <h1 className="text-2xl font-bold text-slate-100">Operations Command Center</h1>
            <p className="text-sm text-slate-400 mt-1">
              Sprint 1 Foundation Setup &bull; Production Architecture Ready
            </p>
          </div>
          <div className="bg-[#0b0f19] px-4 py-3 rounded-lg border border-slate-800 flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>
            <div>
              <p className="text-[11px] text-slate-400 uppercase font-semibold">Backend Connection</p>
              <p className="text-xs font-bold text-emerald-400">
                {loading ? 'Checking...' : health?.status === 'running' ? 'Backend Connected Successfully' : 'Disconnected'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Grid of Module Skeletons */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card title="API Server" className="border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-500/10 text-blue-400 rounded-lg">
              <Server className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Express Node Server</p>
              <p className="text-sm font-semibold text-slate-200">Port 5000 Active</p>
            </div>
          </div>
        </Card>

        <Card title="Database Config" className="border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-teal-500/10 text-teal-400 rounded-lg">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Supabase PostgreSQL</p>
              <p className="text-sm font-semibold text-slate-200">Placeholder Configured</p>
            </div>
          </div>
        </Card>

        <Card title="AI Integration" className="border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-purple-500/10 text-purple-400 rounded-lg">
              <Brain className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Google Gemini SDK</p>
              <p className="text-sm font-semibold text-slate-200">Placeholder Configured</p>
            </div>
          </div>
        </Card>

        <Card title="Authentication" className="border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-amber-500/10 text-amber-400 rounded-lg">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400">JWT & bcrypt</p>
              <p className="text-sm font-semibold text-slate-200">Skeleton APIs Live</p>
            </div>
          </div>
        </Card>
      </div>

      <Card title="Sprint 1 Status & Architecture Note">
        <p className="text-sm text-slate-300 leading-relaxed">
          Sprint 1 focuses exclusively on generating a scalable, production-ready foundation with modular feature-based architecture. AI models, predictions, business workflows, database schemas, and analytics reports will be integrated in subsequent project sprints.
        </p>
      </Card>
    </div>
  );
};
