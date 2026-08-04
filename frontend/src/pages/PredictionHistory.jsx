import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Loader } from '../components/Loader';
import { getPredictionHistory } from '../services/prediction.service';
import { History, Search, Sparkles, AlertTriangle, Clock, CheckCircle2, ShieldAlert, X, Eye } from 'lucide-react';

export const PredictionHistory = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [errorMsg, setErrorMsg] = useState(null);
  const [selectedRecord, setSelectedRecord] = useState(null);

  useEffect(() => {
    const fetchHistory = async () => {
      setLoading(true);
      setErrorMsg(null);
      try {
        const res = await getPredictionHistory();
        setHistory(res.data || []);
      } catch (err) {
        setErrorMsg(err.response?.data?.message || 'Failed to fetch prediction history');
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  const getRiskBadge = (level) => {
    switch (level) {
      case 'High Risk':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-red-500/10 text-red-400 border border-red-500/20">High Risk</span>;
      case 'Medium Risk':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">Medium Risk</span>;
      default:
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Low Risk</span>;
    }
  };

  const filteredHistory = history.filter(item => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      item.patient_name.toLowerCase().includes(q) ||
      (item.department && item.department.toLowerCase().includes(q)) ||
      item.prediction.toLowerCase().includes(q) ||
      item.risk_level.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
          <History className="w-6 h-6 text-purple-400" />
          No-Show Prediction History & Log
        </h1>
        <p className="text-sm text-slate-400 mt-1">Audit log of Random Forest prediction runs and Gemini AI operational recommendations</p>
      </div>

      {errorMsg && (
        <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Datatable Card */}
      <Card>
        <div className="mb-4 flex items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search by patient name, department, or risk level..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#0b0f19] border border-slate-800 rounded-lg pl-9 pr-4 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {loading ? (
          <Loader message="Fetching prediction history log..." />
        ) : filteredHistory.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-slate-400 text-sm font-medium">No prediction history recorded.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="bg-[#0b0f19] text-xs font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-800">
                <tr>
                  <th className="p-3">Patient Name</th>
                  <th className="p-3">Department</th>
                  <th className="p-3">Appt Date</th>
                  <th className="p-3">Prediction</th>
                  <th className="p-3">No-Show Prob.</th>
                  <th className="p-3">Risk Level</th>
                  <th className="p-3">Timestamp</th>
                  <th className="p-3 text-right">Gemini AI</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filteredHistory.map((item) => (
                  <tr key={item.prediction_id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-3 font-semibold text-slate-100">{item.patient_name}</td>
                    <td className="p-3 text-slate-300">{item.department || 'Psychiatry'}</td>
                    <td className="p-3 font-mono text-xs text-slate-400">{item.appointment_date}</td>
                    <td className="p-3 font-bold">{item.prediction}</td>
                    <td className="p-3 font-mono text-xs text-blue-400">
                      {(item.no_show_probability * 100).toFixed(1)}%
                    </td>
                    <td className="p-3">{getRiskBadge(item.risk_level)}</td>
                    <td className="p-3 text-xs text-slate-400 font-mono">
                      {new Date(item.created_at).toLocaleDateString()}
                    </td>
                    <td className="p-3 text-right">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setSelectedRecord(item)}
                        className="flex items-center gap-1.5 ml-auto text-xs py-1"
                      >
                        <Eye className="w-3.5 h-3.5" /> View Guidance
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Gemini Advice Modal */}
      {selectedRecord && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <Card className="w-full max-w-xl p-6 bg-[#131b2e] border-slate-800 relative">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
              <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-400" />
                Gemini AI Decision Support: {selectedRecord.patient_name}
              </h3>
              <button onClick={() => setSelectedRecord(null)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs text-slate-300">
              <div>
                <span className="font-semibold text-slate-400 uppercase tracking-wider block mb-1">Prediction Explanation</span>
                <p className="p-3 rounded bg-[#0b0f19] border border-slate-800 text-slate-200">
                  {selectedRecord.gemini_analysis?.explanation}
                </p>
              </div>

              <div>
                <span className="font-semibold text-slate-400 uppercase tracking-wider block mb-1">Contributing Factors</span>
                <ul className="space-y-1 pl-1">
                  {selectedRecord.gemini_analysis?.contributing_factors?.map((f, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-400" /> {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <span className="font-semibold text-slate-400 uppercase tracking-wider block mb-1">Operational Recommendation</span>
                <p className="p-3 rounded bg-amber-500/10 border border-amber-500/30 text-amber-200 font-medium">
                  {selectedRecord.gemini_analysis?.operational_recommendation}
                </p>
              </div>

              <div>
                <span className="font-semibold text-slate-400 uppercase tracking-wider block mb-1">Preventive Actions</span>
                <div className="space-y-1">
                  {selectedRecord.gemini_analysis?.suggested_preventive_actions?.map((act, i) => (
                    <div key={i} className="p-2 rounded bg-[#0b0f19] border border-slate-800 text-slate-200">
                      ✓ {act}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-800 flex justify-end">
              <Button variant="outline" onClick={() => setSelectedRecord(null)}>
                Close
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};
