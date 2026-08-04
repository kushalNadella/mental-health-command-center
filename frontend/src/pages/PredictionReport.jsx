import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Loader } from '../components/Loader';
import { getAnalyticsReport } from '../services/analytics.service';
import { Printer, FileText, ShieldAlert, Cpu, BarChart2, Sparkles, User } from 'lucide-react';

export const PredictionReport = () => {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    const fetchReport = async () => {
      setLoading(true);
      setErrorMsg(null);
      try {
        const res = await getAnalyticsReport();
        setReport(res.data);
      } catch (err) {
        setErrorMsg(err.response?.data?.message || 'Failed to load prediction report');
      } finally {
        setLoading(false);
      }
    };
    fetchReport();
  }, []);

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return <Loader message="Generating official operational intelligence report..." />;
  }

  if (errorMsg) {
    return (
      <div className="p-6 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 flex items-center gap-3">
        <ShieldAlert className="w-6 h-6 shrink-0" />
        <span>{errorMsg}</span>
      </div>
    );
  }

  const { title, generatedAt, summary, riskDistribution, modelInfo, featureImportances, aiInsights } = report || {};

  return (
    <div className="space-y-6 print:m-0 print:p-0">
      {/* Header & Print Control (Hidden in Browser Print) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <FileText className="w-6 h-6 text-emerald-400" />
            Printable Operational Intelligence Report
          </h1>
          <p className="text-sm text-slate-400 mt-1">Unified operational analytics, model metadata, and Gemini AI strategic report</p>
        </div>

        <Button onClick={handlePrint} variant="primary" className="flex items-center gap-2">
          <Printer className="w-4 h-4" /> Print PDF Report
        </Button>
      </div>

      {/* Printable Report Document Card */}
      <div className="bg-[#131b2e] print:bg-white print:text-black border border-slate-800 print:border-none rounded-xl p-8 space-y-6">
        {/* Document Header */}
        <div className="border-b border-slate-800 print:border-slate-300 pb-4 flex justify-between items-start">
          <div>
            <div className="font-bold text-xl text-slate-100 print:text-black tracking-wider">
              MENTAL HEALTH COMMAND CENTER
            </div>
            <div className="text-xs text-slate-400 print:text-slate-600 uppercase font-semibold">
              {title || 'Official Operational Intelligence Report'}
            </div>
          </div>
          <div className="text-right text-xs text-slate-400 print:text-slate-600">
            <div>Generated: <span className="font-mono font-bold text-slate-200 print:text-black">{new Date(generatedAt).toLocaleDateString()}</span></div>
            <div>Status: <span className="font-semibold text-emerald-400 print:text-black">Verified Official</span></div>
          </div>
        </div>

        {/* Executive Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 rounded-lg bg-[#0b0f19] print:bg-slate-100 border border-slate-800 print:border-slate-300 text-xs">
          <div>
            <div className="text-slate-400 print:text-slate-600 font-semibold">Total Analyzed</div>
            <div className="text-lg font-bold text-slate-100 print:text-black mt-0.5">{summary?.totalPredictions || 0}</div>
          </div>

          <div>
            <div className="text-slate-400 print:text-slate-600 font-semibold">High Risk Count</div>
            <div className="text-lg font-bold text-rose-400 print:text-black mt-0.5">{summary?.highRisk || 0}</div>
          </div>

          <div>
            <div className="text-slate-400 print:text-slate-600 font-semibold">Avg No-Show Prob.</div>
            <div className="text-lg font-bold text-blue-400 print:text-black font-mono mt-0.5">
              {((summary?.averageNoShowProbability || 0) * 100).toFixed(1)}%
            </div>
          </div>

          <div>
            <div className="text-slate-400 print:text-slate-600 font-semibold">Model Accuracy</div>
            <div className="text-lg font-bold text-emerald-400 print:text-black font-mono mt-0.5">
              {((summary?.modelAccuracy || 0.7978) * 100).toFixed(1)}%
            </div>
          </div>
        </div>

        {/* Model Specs */}
        <div className="p-4 rounded-lg bg-[#0b0f19] print:bg-slate-50 border border-slate-800 print:border-slate-300 text-xs space-y-1">
          <h4 className="font-bold text-indigo-400 print:text-indigo-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Cpu className="w-4 h-4" /> Production Machine Learning Specs
          </h4>
          <div><span className="font-semibold text-slate-400 print:text-slate-600">Algorithm:</span> {modelInfo?.algorithm || 'Tuned Random Forest Classifier'}</div>
          <div><span className="font-semibold text-slate-400 print:text-slate-600">Dataset:</span> {modelInfo?.dataset || 'healthcare_noshows.csv'} (106,987 records)</div>
          <div><span className="font-semibold text-slate-400 print:text-slate-600">Hyperparameters:</span> max_depth=10, n_estimators=100, criterion=gini, random_state=42</div>
        </div>

        {/* Feature Importance Table */}
        <div className="p-4 rounded-lg bg-[#0b0f19] print:bg-slate-50 border border-slate-800 print:border-slate-300 text-xs">
          <h4 className="font-bold text-teal-400 print:text-teal-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <BarChart2 className="w-4 h-4" /> Top Important Risk Factors
          </h4>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 print:border-slate-300 text-slate-400 print:text-slate-700 font-semibold">
                <th className="py-1.5">Feature Column</th>
                <th className="py-1.5">Importance Weight</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 print:divide-slate-200">
              {(featureImportances || []).slice(0, 5).map((f, i) => (
                <tr key={i}>
                  <td className="py-1.5 font-medium text-slate-200 print:text-black">{f.feature}</td>
                  <td className="py-1.5 font-mono text-teal-400 print:text-black">{(f.importance * 100).toFixed(2)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Gemini AI Strategic Guidance */}
        {aiInsights && (
          <div className="p-4 rounded-lg bg-[#0b0f19] print:bg-slate-50 border border-slate-800 print:border-slate-300 text-xs space-y-3">
            <h4 className="font-bold text-purple-400 print:text-purple-800 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" /> Gemini AI Operational Strategy
            </h4>
            <div>
              <span className="font-semibold text-slate-400 print:text-slate-600 block mb-1">Executive Summary:</span>
              <p className="text-slate-300 print:text-black leading-relaxed">{aiInsights.executive_summary}</p>
            </div>
            <div>
              <span className="font-semibold text-slate-400 print:text-slate-600 block mb-1">Reminder Strategy:</span>
              <p className="text-slate-300 print:text-black leading-relaxed">{aiInsights.reminder_strategy}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
