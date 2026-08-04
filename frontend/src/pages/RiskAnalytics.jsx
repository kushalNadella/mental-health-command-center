import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Loader } from '../components/Loader';
import { getRiskDistribution, getTrends } from '../services/analytics.service';
import { getModelInfo } from '../services/prediction.service';
import { PieChart, BarChart2, TrendingUp, ShieldAlert, Calendar, Cpu } from 'lucide-react';

export const RiskAnalytics = () => {
  const [riskDist, setRiskDist] = useState(null);
  const [trends, setTrends] = useState(null);
  const [modelInfo, setModelInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);
  const [activeTab, setActiveTab] = useState('daily');

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setErrorMsg(null);
      try {
        const [riskRes, trendRes, infoRes] = await Promise.all([
          getRiskDistribution(),
          getTrends(),
          getModelInfo()
        ]);
        setRiskDist(riskRes.data);
        setTrends(trendRes.data);
        setModelInfo(infoRes.data);
      } catch (err) {
        setErrorMsg(err.response?.data?.message || 'Failed to load risk analytics');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return <Loader message="Analyzing patient risk distribution & trend metrics..." />;
  }

  if (errorMsg) {
    return (
      <div className="p-6 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 flex items-center gap-3">
        <ShieldAlert className="w-6 h-6 shrink-0" />
        <span>{errorMsg}</span>
      </div>
    );
  }

  const featureImportances = modelInfo?.top_feature_importances || [];
  const trendList = activeTab === 'daily' ? trends?.daily : activeTab === 'weekly' ? trends?.weekly : trends?.monthly;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
          <PieChart className="w-6 h-6 text-indigo-400" />
          Risk Analytics & Longitudinal Trends
        </h1>
        <p className="text-sm text-slate-400 mt-1">Detailed risk distribution, multi-horizon trend analysis, and Random Forest feature weights</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Risk Distribution Breakdown Card */}
        <div className="lg:col-span-5 space-y-4">
          <Card className="p-6 bg-[#131b2e] border-slate-800">
            <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-4 flex items-center gap-2">
              <PieChart className="w-4 h-4 text-purple-400" />
              Patient Risk Level Distribution
            </h3>

            <div className="space-y-4">
              {/* High Risk Bar */}
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-rose-400 flex items-center gap-1.5">High Risk (&ge;35% Prob)</span>
                  <span className="text-slate-200">{riskDist?.highRisk} ({riskDist?.highRiskPct}%)</span>
                </div>
                <div className="w-full h-3 bg-[#0b0f19] rounded-full overflow-hidden border border-slate-800">
                  <div className="h-full bg-rose-500" style={{ width: `${riskDist?.highRiskPct || 0}%` }} />
                </div>
              </div>

              {/* Medium Risk Bar */}
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-amber-400 flex items-center gap-1.5">Medium Risk (20% - 34% Prob)</span>
                  <span className="text-slate-200">{riskDist?.mediumRisk} ({riskDist?.mediumRiskPct}%)</span>
                </div>
                <div className="w-full h-3 bg-[#0b0f19] rounded-full overflow-hidden border border-slate-800">
                  <div className="h-full bg-amber-500" style={{ width: `${riskDist?.mediumRiskPct || 0}%` }} />
                </div>
              </div>

              {/* Low Risk Bar */}
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-emerald-400 flex items-center gap-1.5">Low Risk (&lt;20% Prob)</span>
                  <span className="text-slate-200">{riskDist?.lowRisk} ({riskDist?.lowRiskPct}%)</span>
                </div>
                <div className="w-full h-3 bg-[#0b0f19] rounded-full overflow-hidden border border-slate-800">
                  <div className="h-full bg-emerald-500" style={{ width: `${riskDist?.lowRiskPct || 0}%` }} />
                </div>
              </div>
            </div>
          </Card>

          {/* Model Feature Importance */}
          <Card className="p-6 bg-[#131b2e] border-slate-800">
            <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-teal-400" />
              Random Forest Feature Importances
            </h3>

            <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
              {featureImportances.map((item, idx) => (
                <div key={idx} className="space-y-1 text-xs">
                  <div className="flex justify-between text-slate-300">
                    <span>{idx + 1}. {item.feature}</span>
                    <span className="font-mono text-teal-400">{(item.importance * 100).toFixed(2)}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#0b0f19] rounded-full overflow-hidden border border-slate-800">
                    <div className="h-full bg-teal-500" style={{ width: `${Math.min(100, item.importance * 200)}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Prediction Trends Card */}
        <div className="lg:col-span-7">
          <Card className="p-6 bg-[#131b2e] border-slate-800">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
              <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-blue-400" />
                Prediction Volume & Risk Trends
              </h3>

              <div className="flex gap-1 bg-[#0b0f19] p-1 rounded-lg border border-slate-800 text-xs">
                {['daily', 'weekly', 'monthly'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-3 py-1 rounded capitalize font-medium transition-all ${
                      activeTab === tab ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {/* Visual Bar Chart */}
            <div className="space-y-3">
              {(trendList || []).map((t, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-[#0b0f19] border border-slate-800 flex items-center justify-between text-xs">
                  <div className="w-20 font-bold text-slate-200">{t.label}</div>
                  <div className="flex-1 mx-4">
                    <div className="w-full h-4 bg-slate-900 rounded-full overflow-hidden flex">
                      <div className="h-full bg-blue-500" style={{ width: `${Math.min(100, (t.count / 450) * 100)}%` }} />
                      <div className="h-full bg-rose-500" style={{ width: `${Math.min(100, (t.highRisk / 450) * 100)}%` }} />
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-slate-100">{t.count} Total</span>
                    <span className="text-slate-400 text-[10px] block">({t.highRisk} High Risk)</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
