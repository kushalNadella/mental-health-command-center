import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Loader } from '../components/Loader';
import { getAnalyticsDashboard } from '../services/analytics.service';
import { LineChart, ShieldAlert, Clock, CheckCircle2, Zap, Cpu, TrendingUp } from 'lucide-react';

export const AnalyticsDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      setLoading(true);
      setErrorMsg(null);
      try {
        const res = await getAnalyticsDashboard();
        setData(res.data);
      } catch (err) {
        setErrorMsg(err.response?.data?.message || 'Failed to load analytics dashboard');
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) {
    return <Loader message="Aggregating hospital operational analytics & risk metrics..." />;
  }

  if (errorMsg) {
    return (
      <div className="p-6 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 flex items-center gap-3">
        <ShieldAlert className="w-6 h-6 shrink-0" />
        <span>{errorMsg}</span>
      </div>
    );
  }

  const { totalPredictions, highRisk, mediumRisk, lowRisk, averageNoShowProbability, modelAccuracy, recentPredictions } = data || {};

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
          <LineChart className="w-6 h-6 text-blue-400" />
          AI Operational Analytics Dashboard
        </h1>
        <p className="text-sm text-slate-400 mt-1">Executive overview of hospital appointment attendance risks, model accuracy, and prediction metrics</p>
      </div>

      {/* Summary KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <Card className="p-4 bg-[#131b2e] border-slate-800">
          <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Total Predictions</div>
          <div className="text-2xl font-extrabold text-slate-100 mt-1">{totalPredictions || 0}</div>
          <div className="text-[11px] text-slate-500 mt-0.5">Historical Logs</div>
        </Card>

        <Card className="p-4 bg-[#131b2e] border-slate-800">
          <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Average Risk</div>
          <div className="text-2xl font-extrabold text-blue-400 mt-1 font-mono">
            {((averageNoShowProbability || 0) * 100).toFixed(1)}%
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">No-Show Prob</div>
        </Card>

        <Card className="p-4 bg-[#131b2e] border-slate-800">
          <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">High Risk</div>
          <div className="text-2xl font-extrabold text-rose-400 mt-1">{highRisk || 0}</div>
          <div className="text-[11px] text-rose-500/80 mt-0.5">Action Required</div>
        </Card>

        <Card className="p-4 bg-[#131b2e] border-slate-800">
          <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Medium Risk</div>
          <div className="text-2xl font-extrabold text-amber-400 mt-1">{mediumRisk || 0}</div>
          <div className="text-[11px] text-amber-500/80 mt-0.5">Monitor Cadence</div>
        </Card>

        <Card className="p-4 bg-[#131b2e] border-slate-800">
          <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Low Risk</div>
          <div className="text-2xl font-extrabold text-emerald-400 mt-1">{lowRisk || 0}</div>
          <div className="text-[11px] text-emerald-500/80 mt-0.5">Standard Slot</div>
        </Card>

        <Card className="p-4 bg-[#131b2e] border-slate-800">
          <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Model Accuracy</div>
          <div className="text-2xl font-extrabold text-purple-400 mt-1 font-mono">
            {((modelAccuracy || 0.7978) * 100).toFixed(1)}%
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">Tuned Random Forest</div>
        </Card>
      </div>

      {/* Recent Predictions Table Card */}
      <Card className="p-6">
        <h3 className="font-bold text-slate-200 text-sm mb-4 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-blue-400" />
          Recent Prediction Activity Stream
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-300">
            <thead className="bg-[#0b0f19] text-xs font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-800">
              <tr>
                <th className="p-3">Patient Name</th>
                <th className="p-3">Department</th>
                <th className="p-3">Appt Date</th>
                <th className="p-3">Prediction</th>
                <th className="p-3">Probability</th>
                <th className="p-3">Risk Level</th>
                <th className="p-3">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {(recentPredictions || []).map((item) => (
                <tr key={item.prediction_id} className="hover:bg-slate-800/40">
                  <td className="p-3 font-semibold text-slate-100">{item.patient_name}</td>
                  <td className="p-3 text-slate-300">{item.department || 'Psychiatry'}</td>
                  <td className="p-3 font-mono text-xs text-slate-400">{item.appointment_date}</td>
                  <td className="p-3 font-bold">{item.prediction}</td>
                  <td className="p-3 font-mono text-xs text-blue-400">
                    {((item.no_show_probability || 0) * 100).toFixed(1)}%
                  </td>
                  <td className="p-3">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                      item.risk_level === 'High Risk' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                      item.risk_level === 'Medium Risk' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                      'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    }`}>
                      {item.risk_level}
                    </span>
                  </td>
                  <td className="p-3 text-xs text-slate-400 font-mono">
                    {new Date(item.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
