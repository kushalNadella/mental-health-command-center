import React from 'react';
import { Card } from '../components/Card';
import { Settings as SettingsIcon, Info, Cpu, Layers, Code, Shield, CheckCircle2 } from 'lucide-react';

export const Settings = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
          <SettingsIcon className="w-6 h-6 text-indigo-400" />
          System Settings & Platform Information
        </h1>
        <p className="text-sm text-slate-400 mt-1">Application parameters, technology stack specifications, and deployment configuration</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Application Information Card */}
        <div className="lg:col-span-6 space-y-6">
          <Card className="p-6 bg-[#131b2e] border-slate-800">
            <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Info className="w-4 h-4 text-blue-400" />
              Application Metadata
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between py-2 border-b border-slate-800/80">
                <span className="text-slate-400">Application Name</span>
                <span className="font-bold text-slate-100">Mental Health Command Center</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-800/80">
                <span className="text-slate-400">Current Phase / Sprint</span>
                <span className="font-bold text-emerald-400">Sprint 7 (Final Production Readiness)</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-800/80">
                <span className="text-slate-400">Production Release Version</span>
                <span className="font-mono font-bold text-purple-400">v1.0.0</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-800/80">
                <span className="text-slate-400">Environment Mode</span>
                <span className="font-bold text-slate-200">Production / Staging</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-slate-400">Architecture Pattern</span>
                <span className="font-semibold text-indigo-400">Feature-Based Clean Architecture</span>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-[#131b2e] border-slate-800">
            <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-400" />
              Security & Guardrails
            </h3>

            <div className="space-y-2 text-xs text-slate-300">
              <div className="p-3 rounded-lg bg-[#0b0f19] border border-slate-800 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Helmet HTTP Security Headers & Content Policy</span>
              </div>
              <div className="p-3 rounded-lg bg-[#0b0f19] border border-slate-800 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Express Rate Limiting (300 req / 15 min per IP)</span>
              </div>
              <div className="p-3 rounded-lg bg-[#0b0f19] border border-slate-800 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Strict Operational Decision Support Boundary (No AI Diagnosis)</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Technology Stack Card */}
        <div className="lg:col-span-6 space-y-6">
          <Card className="p-6 bg-[#131b2e] border-slate-800">
            <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Layers className="w-4 h-4 text-teal-400" />
              Technology Stack Specifications
            </h3>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-lg bg-[#0b0f19] border border-slate-800">
                <div className="font-bold text-slate-100 mb-1">Frontend Layer</div>
                <div className="text-slate-400">React 18 + Vite 5 + TailwindCSS + Lucide Icons</div>
              </div>

              <div className="p-3 rounded-lg bg-[#0b0f19] border border-slate-800">
                <div className="font-bold text-slate-100 mb-1">Backend API Layer</div>
                <div className="text-slate-400">Node.js Express (ES Modules) + Supabase Client</div>
              </div>

              <div className="p-3 rounded-lg bg-[#0b0f19] border border-slate-800">
                <div className="font-bold text-slate-100 mb-1">Machine Learning Engine</div>
                <div className="text-slate-400">Python 3 + Scikit-Learn Random Forest (`max_depth=10`, `n_estimators=100`)</div>
              </div>

              <div className="p-3 rounded-lg bg-[#0b0f19] border border-slate-800">
                <div className="font-bold text-slate-100 mb-1">Generative AI Engine</div>
                <div className="text-slate-400">Google Gemini 1.5 Flash (Operational Decision Support & Explanation)</div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
