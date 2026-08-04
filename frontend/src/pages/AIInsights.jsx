import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Loader } from '../components/Loader';
import { getAIInsights } from '../services/analytics.service';
import { Sparkles, Lightbulb, Check, ShieldAlert, Calendar, Clock, ArrowRight } from 'lucide-react';

export const AIInsights = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    const fetchInsights = async () => {
      setLoading(true);
      setErrorMsg(null);
      try {
        const res = await getAIInsights();
        setData(res.data);
      } catch (err) {
        setErrorMsg(err.response?.data?.message || 'Failed to generate AI insights');
      } finally {
        setLoading(false);
      }
    };
    fetchInsights();
  }, []);

  if (loading) {
    return <Loader message="Synthesizing Gemini AI operational intelligence & hospital recommendations..." />;
  }

  if (errorMsg) {
    return (
      <div className="p-6 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 flex items-center gap-3">
        <ShieldAlert className="w-6 h-6 shrink-0" />
        <span>{errorMsg}</span>
      </div>
    );
  }

  const { insights, analyzedAt } = data || {};

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-purple-400" />
          Gemini AI Operational Intelligence & Strategy
        </h1>
        <p className="text-sm text-slate-400 mt-1">Generative AI operational decision support synthesized from hospital prediction trends</p>
      </div>

      <div className="space-y-4">
        {/* Executive Summary Card */}
        <Card className="p-6 bg-gradient-to-r from-purple-950/40 via-[#131b2e] to-indigo-950/40 border-purple-500/30">
          <div className="flex items-center gap-2 text-purple-400 font-bold text-xs uppercase tracking-wider mb-2">
            <Sparkles className="w-4 h-4" /> Executive Summary
          </div>
          <p className="text-sm text-slate-200 leading-relaxed font-medium">
            {insights?.executive_summary}
          </p>
          <div className="text-[11px] text-slate-500 mt-3 font-mono">
            Synthesized at: {new Date(analyzedAt).toLocaleString()}
          </div>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* High Risk Cohort Analysis */}
          <Card className="p-6 bg-[#131b2e] border-slate-800">
            <h3 className="text-sm font-bold text-rose-400 uppercase tracking-wider mb-3 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4" /> High Risk Cohort Analysis
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed p-4 rounded-lg bg-[#0b0f19] border border-slate-800">
              {insights?.high_risk_analysis}
            </p>
          </Card>

          {/* Reminder Strategy */}
          <Card className="p-6 bg-[#131b2e] border-slate-800">
            <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Clock className="w-4 h-4" /> Patient Reminder Cadence Strategy
            </h3>
            <p className="text-xs text-amber-200/90 leading-relaxed p-4 rounded-lg bg-amber-500/10 border border-amber-500/30 font-medium">
              {insights?.reminder_strategy}
            </p>
          </Card>
        </div>

        {/* Operational Recommendations Card */}
        <Card className="p-6 bg-[#131b2e] border-slate-800">
          <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-3 flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-amber-400" /> Key Hospital Operational Recommendations
          </h3>
          <div className="space-y-2 text-xs">
            {(insights?.operational_recommendations || []).map((rec, idx) => (
              <div key={idx} className="p-3 rounded-lg bg-[#0b0f19] border border-slate-800 text-slate-200 flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{rec}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Scheduling Recommendations Card */}
        <Card className="p-6 bg-[#131b2e] border-slate-800">
          <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-3 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-blue-400" /> Scheduling & Capacity Guidance
          </h3>
          <div className="space-y-2 text-xs">
            {(insights?.scheduling_recommendations || []).map((tip, idx) => (
              <div key={idx} className="p-3 rounded-lg bg-[#0b0f19] border border-slate-800 text-slate-200 flex items-start gap-2.5">
                <ArrowRight className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>{tip}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};
