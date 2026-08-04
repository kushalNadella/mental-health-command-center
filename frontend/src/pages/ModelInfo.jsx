import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Loader } from '../components/Loader';
import { getModelInfo } from '../services/prediction.service';
import { Cpu, ShieldCheck, BarChart2, HardDrive, CheckCircle2, ShieldAlert } from 'lucide-react';

export const ModelInfo = () => {
  const [modelInfo, setModelInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    const fetchInfo = async () => {
      setLoading(true);
      setErrorMsg(null);
      try {
        const res = await getModelInfo();
        setModelInfo(res.data);
      } catch (err) {
        setErrorMsg(err.response?.data?.message || 'Failed to load model info');
      } finally {
        setLoading(false);
      }
    };
    fetchInfo();
  }, []);

  if (loading) {
    return <Loader message="Fetching Random Forest model artifacts and metadata..." />;
  }

  if (errorMsg) {
    return (
      <div className="p-6 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 flex items-center gap-3">
        <ShieldAlert className="w-6 h-6 shrink-0" />
        <span>{errorMsg}</span>
      </div>
    );
  }

  const { metrics, top_feature_importances } = modelInfo || {};

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
          <Cpu className="w-6 h-6 text-teal-400" />
          Random Forest Model Metadata & Joblib Status
        </h1>
        <p className="text-sm text-slate-400 mt-1">Detailed hyperparameter configurations, serialized artifact paths, and feature importances</p>
      </div>

      {/* Model Spec Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-5 bg-[#131b2e] border-slate-800">
          <div className="flex items-center gap-3">
            <Cpu className="w-6 h-6 text-indigo-400" />
            <div>
              <div className="text-xs text-slate-400 uppercase font-semibold">Algorithm</div>
              <div className="text-base font-bold text-slate-100">Random Forest Classifier</div>
              <div className="text-xs text-slate-500 mt-0.5">n_estimators = 100</div>
            </div>
          </div>
        </Card>

        <Card className="p-5 bg-[#131b2e] border-slate-800">
          <div className="flex items-center gap-3">
            <HardDrive className="w-6 h-6 text-teal-400" />
            <div>
              <div className="text-xs text-slate-400 uppercase font-semibold">Artifact Serialization</div>
              <div className="text-base font-bold text-slate-100">Joblib Format</div>
              <div className="text-xs text-slate-500 mt-0.5">model.joblib & preprocessor.joblib</div>
            </div>
          </div>
        </Card>

        <Card className="p-5 bg-[#131b2e] border-slate-800">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-emerald-400" />
            <div>
              <div className="text-xs text-slate-400 uppercase font-semibold">Target Variable</div>
              <div className="text-base font-bold text-slate-100">no_show</div>
              <div className="text-xs text-slate-500 mt-0.5">Binary (0 = Show, 1 = Missed)</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Feature Importances Table */}
      <Card className="p-6">
        <h3 className="font-bold text-slate-200 text-sm mb-4 flex items-center gap-2">
          <BarChart2 className="w-4 h-4 text-purple-400" />
          Feature Importance Rankings
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-300">
            <thead className="bg-[#0b0f19] text-xs font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-800">
              <tr>
                <th className="p-3">Rank</th>
                <th className="p-3">Feature Name</th>
                <th className="p-3">Importance Score</th>
                <th className="p-3">Weight Bar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {(top_feature_importances || []).map((f, idx) => (
                <tr key={idx} className="hover:bg-slate-800/40">
                  <td className="p-3 font-mono text-xs text-slate-400">#{idx + 1}</td>
                  <td className="p-3 font-medium text-slate-200">{f.feature}</td>
                  <td className="p-3 font-mono text-xs text-purple-300">{(f.importance * 100).toFixed(2)}%</td>
                  <td className="p-3 w-1/3">
                    <div className="w-full h-2 bg-[#0b0f19] rounded-full overflow-hidden border border-slate-800">
                      <div
                        className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
                        style={{ width: `${Math.min(100, f.importance * 500)}%` }}
                      />
                    </div>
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
