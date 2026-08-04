import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Loader } from '../components/Loader';
import { getClinicalReports } from '../services/reports.service';
import { ClipboardList, FileText, HeartPulse, Pill, CalendarCheck, ShieldAlert, Activity } from 'lucide-react';

export const ClinicalReports = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    const fetchClinical = async () => {
      setLoading(true);
      setErrorMsg(null);
      try {
        const res = await getClinicalReports();
        setData(res.data);
      } catch (err) {
        setErrorMsg(err.response?.data?.message || 'Failed to load clinical reports');
      } finally {
        setLoading(false);
      }
    };
    fetchClinical();
  }, []);

  if (loading) {
    return <Loader message="Aggregating clinical consultation statistics & diagnostic summaries..." />;
  }

  if (errorMsg) {
    return (
      <div className="p-6 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 flex items-center gap-3">
        <ShieldAlert className="w-6 h-6 shrink-0" />
        <span>{errorMsg}</span>
      </div>
    );
  }

  const { assessmentsSummary, clinicalNotesSummary, carePlansSummary, prescriptionsSummary, followUpsSummary } = data || {};

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
          <HeartPulse className="w-6 h-6 text-purple-400" />
          Clinical Consultation Intelligence Reports
        </h1>
        <p className="text-sm text-slate-400 mt-1">Aggregated statistics across patient assessments, clinical progress notes, care plans, medications, and follow-ups</p>
      </div>

      {/* Summary KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="p-4 bg-[#131b2e] border-slate-800">
          <div className="text-xs text-slate-400 uppercase font-semibold">Total Assessments</div>
          <div className="text-2xl font-extrabold text-purple-400 mt-1">{assessmentsSummary?.total || 0}</div>
          <div className="text-[11px] text-slate-500 mt-0.5">Recorded</div>
        </Card>

        <Card className="p-4 bg-[#131b2e] border-slate-800">
          <div className="text-xs text-slate-400 uppercase font-semibold">Clinical Notes</div>
          <div className="text-2xl font-extrabold text-blue-400 mt-1">{clinicalNotesSummary?.total || 0}</div>
          <div className="text-[11px] text-slate-500 mt-0.5">Doctor Notes</div>
        </Card>

        <Card className="p-4 bg-[#131b2e] border-slate-800">
          <div className="text-xs text-slate-400 uppercase font-semibold">Care Plans</div>
          <div className="text-2xl font-extrabold text-emerald-400 mt-1">{carePlansSummary?.total || 0}</div>
          <div className="text-[11px] text-slate-500 mt-0.5">Treatment Strategies</div>
        </Card>

        <Card className="p-4 bg-[#131b2e] border-slate-800">
          <div className="text-xs text-slate-400 uppercase font-semibold">Prescriptions</div>
          <div className="text-2xl font-extrabold text-teal-400 mt-1">{prescriptionsSummary?.total || 0}</div>
          <div className="text-[11px] text-slate-500 mt-0.5">Medications Issued</div>
        </Card>

        <Card className="p-4 bg-[#131b2e] border-slate-800">
          <div className="text-xs text-slate-400 uppercase font-semibold">Follow-Ups</div>
          <div className="text-2xl font-extrabold text-indigo-400 mt-1">{followUpsSummary?.total || 0}</div>
          <div className="text-[11px] text-slate-500 mt-0.5">Scheduled Sessions</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Diagnostic Severity Breakdown Card */}
        <Card className="p-6 bg-[#131b2e] border-slate-800">
          <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-4 flex items-center gap-2">
            <ClipboardList className="w-4 h-4 text-purple-400" />
            Assessment Severity Breakdown
          </h3>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-rose-400">Severe Diagnostic Burden</span>
                <span className="text-slate-200">{assessmentsSummary?.severityBreakdown?.Severe || 0}</span>
              </div>
              <div className="w-full h-3 bg-[#0b0f19] rounded-full overflow-hidden border border-slate-800">
                <div className="h-full bg-rose-500" style={{ width: `${Math.min(100, (assessmentsSummary?.severityBreakdown?.Severe || 0) * 10)}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-amber-400">Moderate Diagnostic Burden</span>
                <span className="text-slate-200">{assessmentsSummary?.severityBreakdown?.Moderate || 0}</span>
              </div>
              <div className="w-full h-3 bg-[#0b0f19] rounded-full overflow-hidden border border-slate-800">
                <div className="h-full bg-amber-500" style={{ width: `${Math.min(100, (assessmentsSummary?.severityBreakdown?.Moderate || 0) * 10)}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-emerald-400">Mild / Subclinical</span>
                <span className="text-slate-200">{assessmentsSummary?.severityBreakdown?.Mild || 0}</span>
              </div>
              <div className="w-full h-3 bg-[#0b0f19] rounded-full overflow-hidden border border-slate-800">
                <div className="h-full bg-emerald-500" style={{ width: `${Math.min(100, (assessmentsSummary?.severityBreakdown?.Mild || 0) * 10)}%` }} />
              </div>
            </div>
          </div>
        </Card>

        {/* Care Plan Status Breakdown Card */}
        <Card className="p-6 bg-[#131b2e] border-slate-800">
          <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-4 flex items-center gap-2">
            <HeartPulse className="w-4 h-4 text-emerald-400" />
            Care Plan Status Distribution
          </h3>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-emerald-400">Active Care Plans</span>
                <span className="text-slate-200">{carePlansSummary?.careStatusBreakdown?.Active || 0}</span>
              </div>
              <div className="w-full h-3 bg-[#0b0f19] rounded-full overflow-hidden border border-slate-800">
                <div className="h-full bg-emerald-500" style={{ width: `${Math.min(100, (carePlansSummary?.careStatusBreakdown?.Active || 0) * 10)}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-blue-400">Completed Care Plans</span>
                <span className="text-slate-200">{carePlansSummary?.careStatusBreakdown?.Completed || 0}</span>
              </div>
              <div className="w-full h-3 bg-[#0b0f19] rounded-full overflow-hidden border border-slate-800">
                <div className="h-full bg-blue-500" style={{ width: `${Math.min(100, (carePlansSummary?.careStatusBreakdown?.Completed || 0) * 10)}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-amber-400">Pending Review</span>
                <span className="text-slate-200">{carePlansSummary?.careStatusBreakdown?.Pending || 0}</span>
              </div>
              <div className="w-full h-3 bg-[#0b0f19] rounded-full overflow-hidden border border-slate-800">
                <div className="h-full bg-amber-500" style={{ width: `${Math.min(100, (carePlansSummary?.careStatusBreakdown?.Pending || 0) * 10)}%` }} />
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
