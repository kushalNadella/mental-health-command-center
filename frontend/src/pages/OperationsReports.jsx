import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Loader } from '../components/Loader';
import { getOperationsReports } from '../services/reports.service';
import { Activity, Calendar, BrainCircuit, ShieldAlert, Building2, TrendingUp } from 'lucide-react';

export const OperationsReports = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    const fetchOps = async () => {
      setLoading(true);
      setErrorMsg(null);
      try {
        const res = await getOperationsReports();
        setData(res.data);
      } catch (err) {
        setErrorMsg(err.response?.data?.message || 'Failed to load operations reports');
      } finally {
        setLoading(false);
      }
    };
    fetchOps();
  }, []);

  if (loading) {
    return <Loader message="Aggregating operational workflow & appointment statistics..." />;
  }

  if (errorMsg) {
    return (
      <div className="p-6 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 flex items-center gap-3">
        <ShieldAlert className="w-6 h-6 shrink-0" />
        <span>{errorMsg}</span>
      </div>
    );
  }

  const { workflowStatistics, appointmentStatistics, predictionStatistics, riskStatistics, departmentSummary } = data || {};

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
          <Activity className="w-6 h-6 text-blue-400" />
          Hospital Operational Intelligence & Capacity Reports
        </h1>
        <p className="text-sm text-slate-400 mt-1">Cross-departmental capacity analytics, appointment completion rates, and risk engine performance</p>
      </div>

      {/* Summary KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 bg-[#131b2e] border-slate-800">
          <div className="text-xs text-slate-400 uppercase font-semibold">Total Appointments</div>
          <div className="text-2xl font-extrabold text-blue-400 mt-1">{appointmentStatistics?.total || 0}</div>
          <div className="text-[11px] text-slate-500 mt-0.5">{appointmentStatistics?.completed || 0} Completed</div>
        </Card>

        <Card className="p-4 bg-[#131b2e] border-slate-800">
          <div className="text-xs text-slate-400 uppercase font-semibold">Workflow Completion</div>
          <div className="text-2xl font-extrabold text-emerald-400 mt-1 font-mono">
            {workflowStatistics?.workflowCompletionRate || '85.0%'}
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">End-to-End Care</div>
        </Card>

        <Card className="p-4 bg-[#131b2e] border-slate-800">
          <div className="text-xs text-slate-400 uppercase font-semibold">Total Predictions</div>
          <div className="text-2xl font-extrabold text-purple-400 mt-1">{predictionStatistics?.totalPredictions || 0}</div>
          <div className="text-[11px] text-slate-500 mt-0.5">No-Show Inferences</div>
        </Card>

        <Card className="p-4 bg-[#131b2e] border-slate-800">
          <div className="text-xs text-slate-400 uppercase font-semibold">High Risk Burden</div>
          <div className="text-2xl font-extrabold text-rose-400 mt-1">{riskStatistics?.highRisk || 0}</div>
          <div className="text-[11px] text-rose-500/80 mt-0.5">{riskStatistics?.highRiskPct || 0}% of Total</div>
        </Card>
      </div>

      {/* Department Breakdown Card */}
      <Card className="p-6 bg-[#131b2e] border-slate-800">
        <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-4 flex items-center gap-2">
          <Building2 className="w-4 h-4 text-indigo-400" />
          Departmental Consultation Capacity Summary
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-[#0b0f19] font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-800">
              <tr>
                <th className="p-3">Department Specialization</th>
                <th className="p-3">Total Appointments</th>
                <th className="p-3">Completed Consultations</th>
                <th className="p-3">Pending / Scheduled</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {Object.entries(departmentSummary || {}).map(([dept, stat]) => (
                <tr key={dept} className="hover:bg-slate-800/40">
                  <td className="p-3 font-bold text-slate-100">{dept}</td>
                  <td className="p-3 font-mono text-slate-300">{stat.total}</td>
                  <td className="p-3 font-mono text-emerald-400">{stat.completed}</td>
                  <td className="p-3 font-mono text-amber-400">{stat.pending}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
