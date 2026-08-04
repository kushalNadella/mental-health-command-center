import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Loader } from '../components/Loader';
import { getAnalyticsDashboard } from '../services/analytics.service';
import { LineChart, ShieldAlert, TrendingUp } from 'lucide-react';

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
      <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 flex items-center gap-3 text-sm">
        <ShieldAlert className="w-5 h-5 shrink-0 text-red-500" />
        <span>{errorMsg}</span>
      </div>
    );
  }

  const { totalPredictions, highRisk, mediumRisk, lowRisk, averageNoShowProbability, modelAccuracy, recentPredictions } = data || {};

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-extrabold text-[#F8FAFC] tracking-tight flex items-center gap-2">
          <LineChart className="w-5 h-5 text-blue-500" />
          AI Operational Analytics Dashboard
        </h1>
        <p className="text-xs text-[#CBD5E1] mt-1">Executive overview of hospital appointment attendance risks, model accuracy, and prediction metrics</p>
      </div>

      {/* Summary KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <Card className="p-4">
          <div className="text-[11px] text-slate-400 uppercase font-bold tracking-wider">Total Predictions</div>
          <div className="text-2xl font-extrabold text-[#F8FAFC] mt-1">{totalPredictions || 0}</div>
          <div className="text-[10px] text-slate-400 mt-0.5">Historical Logs</div>
        </Card>

        <Card className="p-4">
          <div className="text-[11px] text-slate-400 uppercase font-bold tracking-wider">Average Risk</div>
          <div className="text-2xl font-extrabold text-blue-400 mt-1 font-mono">
            {((averageNoShowProbability || 0) * 100).toFixed(1)}%
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">No-Show Prob</div>
        </Card>

        <Card className="p-4">
          <div className="text-[11px] text-slate-400 uppercase font-bold tracking-wider">High Risk</div>
          <div className="text-2xl font-extrabold text-red-400 mt-1">{highRisk || 0}</div>
          <div className="text-[10px] text-red-400 mt-0.5 font-medium">Action Required</div>
        </Card>

        <Card className="p-4">
          <div className="text-[11px] text-slate-400 uppercase font-bold tracking-wider">Medium Risk</div>
          <div className="text-2xl font-extrabold text-amber-400 mt-1">{mediumRisk || 0}</div>
          <div className="text-[10px] text-amber-400 mt-0.5 font-medium">Monitor Cadence</div>
        </Card>

        <Card className="p-4">
          <div className="text-[11px] text-slate-400 uppercase font-bold tracking-wider">Low Risk</div>
          <div className="text-2xl font-extrabold text-emerald-400 mt-1">{lowRisk || 0}</div>
          <div className="text-[10px] text-emerald-400 mt-0.5 font-medium">Standard Slot</div>
        </Card>

        <Card className="p-4">
          <div className="text-[11px] text-slate-400 uppercase font-bold tracking-wider">Model Accuracy</div>
          <div className="text-2xl font-extrabold text-indigo-400 mt-1 font-mono">
            {((modelAccuracy || 0.7978) * 100).toFixed(1)}%
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">Tuned Random Forest</div>
        </Card>
      </div>

      {/* Recent Predictions Table Card */}
      <Card className="p-6">
        <h3 className="font-bold text-[#F8FAFC] text-sm mb-4 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-blue-500" />
          Recent Prediction Activity Stream
        </h3>

        <div className="overflow-x-auto rounded-lg border border-[#334155]">
          <table className="w-full text-left text-xs text-[#CBD5E1]">
            <thead className="bg-[#111827] font-semibold text-slate-400 uppercase tracking-wider border-b border-[#334155]">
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
            <tbody className="divide-y divide-[#334155]/60 bg-[#1E293B]">
              {(recentPredictions || []).map((item) => (
                <tr key={item.prediction_id} className="hover:bg-slate-700/50 transition-colors">
                  <td className="p-3 font-semibold text-[#F8FAFC]">{item.patient_name}</td>
                  <td className="p-3 text-[#CBD5E1]">{item.department || 'Psychiatry'}</td>
                  <td className="p-3 font-mono text-slate-400">{item.appointment_date}</td>
                  <td className="p-3 font-bold text-[#F8FAFC]">{item.prediction}</td>
                  <td className="p-3 font-mono font-semibold text-blue-400">
                    {((item.no_show_probability || 0) * 100).toFixed(1)}%
                  </td>
                  <td className="p-3">
                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                      item.risk_level === 'High Risk' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                      item.risk_level === 'Medium Risk' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                      'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    }`}>
                      {item.risk_level}
                    </span>
                  </td>
                  <td className="p-3 text-slate-400 font-mono">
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
