import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Loader } from '../components/Loader';
import { getExecutiveReport } from '../services/reports.service';
import { Printer, Sparkles, ShieldAlert, Check, HeartPulse, BrainCircuit } from 'lucide-react';

export const ExecutiveReport = () => {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    const fetchExec = async () => {
      setLoading(true);
      setErrorMsg(null);
      try {
        const res = await getExecutiveReport();
        setReport(res.data);
      } catch (err) {
        setErrorMsg(err.response?.data?.message || 'Failed to load executive report');
      } finally {
        setLoading(false);
      }
    };
    fetchExec();
  }, []);

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return <Loader message="Generating consolidated executive business intelligence report..." />;
  }

  if (errorMsg) {
    return (
      <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 flex items-center gap-3 text-sm">
        <ShieldAlert className="w-5 h-5 shrink-0 text-red-500" />
        <span>{errorMsg}</span>
      </div>
    );
  }

  const { reportTitle, generatedAt, hospitalOverview, clinicalOverview, predictionSummary, geminiExecutiveSummary, operationalRecommendations } = report || {};

  return (
    <div className="space-y-6 print:m-0 print:p-0">
      {/* Header & Print Control (Hidden in Browser Print) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
        <div>
          <h1 className="text-xl font-extrabold text-[#F8FAFC] tracking-tight flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-400" />
            Consolidated Executive Intelligence Report
          </h1>
          <p className="text-xs text-[#CBD5E1] mt-1">High-level hospital summary combining clinical throughput, operational analytics, and Gemini AI executive guidance</p>
        </div>

        <Button onClick={handlePrint} variant="primary" className="flex items-center gap-2">
          <Printer className="w-4 h-4" /> Print Executive PDF
        </Button>
      </div>

      {/* Printable Report Document Card */}
      <div className="bg-[#1E293B] print:bg-white print:text-black border border-[#334155] print:border-none rounded-xl p-8 shadow-sm space-y-6">
        {/* Document Header */}
        <div className="border-b border-[#334155] print:border-slate-300 pb-4 flex justify-between items-start">
          <div>
            <div className="font-extrabold text-xl text-[#F8FAFC] print:text-black tracking-wider">
              MENTAL HEALTH COMMAND CENTER
            </div>
            <div className="text-xs text-slate-400 print:text-slate-600 uppercase font-semibold">
              {reportTitle || 'Official Executive Business Intelligence Report'}
            </div>
          </div>
          <div className="text-right text-xs text-slate-400 print:text-slate-600">
            <div>Date: <span className="font-mono font-bold text-[#F8FAFC] print:text-black">{new Date(generatedAt).toLocaleDateString()}</span></div>
            <div>Classification: <span className="font-semibold text-purple-400 print:text-black">Executive Confidential</span></div>
          </div>
        </div>

        {/* Executive Metrics Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 rounded-lg bg-[#111827] print:bg-slate-100 border border-[#334155] print:border-slate-300 text-xs">
          <div>
            <div className="text-slate-400 print:text-slate-600 font-semibold">Hospital Patients</div>
            <div className="text-lg font-bold text-[#F8FAFC] print:text-black mt-0.5">{hospitalOverview?.totalPatients || 0}</div>
          </div>

          <div>
            <div className="text-slate-400 print:text-slate-600 font-semibold">Active Doctors</div>
            <div className="text-lg font-bold text-indigo-400 print:text-black mt-0.5">{hospitalOverview?.totalDoctors || 0}</div>
          </div>

          <div>
            <div className="text-slate-400 print:text-slate-600 font-semibold">Total Consultations</div>
            <div className="text-lg font-bold text-emerald-400 print:text-black mt-0.5">{hospitalOverview?.totalConsultations || 0}</div>
          </div>

          <div>
            <div className="text-slate-400 print:text-slate-600 font-semibold">Predictions Scored</div>
            <div className="text-lg font-bold text-purple-400 print:text-black mt-0.5">{predictionSummary?.totalPredictions || 0}</div>
          </div>
        </div>

        {/* Clinical & Operational Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-[#111827] print:bg-slate-50 border border-[#334155] print:border-slate-300 text-xs space-y-1.5">
            <h4 className="font-bold text-purple-400 print:text-purple-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <HeartPulse className="w-4 h-4" /> Clinical Consultation Overview
            </h4>
            <div><span className="font-semibold text-slate-400 print:text-slate-600">Total Assessments:</span> {clinicalOverview?.totalAssessments || 0}</div>
            <div><span className="font-semibold text-slate-400 print:text-slate-600">Clinical Progress Notes:</span> {clinicalOverview?.totalNotes || 0}</div>
            <div><span className="font-semibold text-slate-400 print:text-slate-600">Active Care Plans:</span> {clinicalOverview?.totalCarePlans || 0}</div>
            <div><span className="font-semibold text-slate-400 print:text-slate-600">Prescriptions Issued:</span> {clinicalOverview?.totalPrescriptions || 0}</div>
          </div>

          <div className="p-4 rounded-lg bg-[#111827] print:bg-slate-50 border border-[#334155] print:border-slate-300 text-xs space-y-1.5">
            <h4 className="font-bold text-blue-400 print:text-blue-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <BrainCircuit className="w-4 h-4" /> Predictive Analytics Overview
            </h4>
            <div><span className="font-semibold text-slate-400 print:text-slate-600">Model Algorithm:</span> Tuned Random Forest Classifier</div>
            <div><span className="font-semibold text-slate-400 print:text-slate-600">Classification Reliability:</span> {((predictionSummary?.modelAccuracy || 0.7978) * 100).toFixed(1)}%</div>
            <div><span className="font-semibold text-slate-400 print:text-slate-600">Average No-Show Risk:</span> {((predictionSummary?.averageNoShowProbability || 0) * 100).toFixed(1)}%</div>
            <div><span className="font-semibold text-slate-400 print:text-slate-600">High Risk Patients:</span> {predictionSummary?.highRiskPatients || 0}</div>
          </div>
        </div>

        {/* Gemini AI Executive Summary */}
        <div className="p-4 rounded-lg bg-purple-950/30 print:bg-slate-50 border border-purple-500/30 print:border-slate-300 text-xs space-y-3">
          <h4 className="font-bold text-purple-400 print:text-purple-800 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-purple-400" /> Gemini AI Executive Guidance
          </h4>
          <p className="text-[#F8FAFC] print:text-black leading-relaxed font-medium">
            {geminiExecutiveSummary}
          </p>
        </div>

        {/* Operational Recommendations List */}
        <div className="p-4 rounded-lg bg-[#111827] print:bg-slate-50 border border-[#334155] print:border-slate-300 text-xs space-y-2">
          <h4 className="font-bold text-emerald-400 print:text-emerald-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Check className="w-4 h-4 text-emerald-400" /> Recommended Executive Actions
          </h4>
          {(operationalRecommendations || []).map((rec, i) => (
            <div key={i} className="flex items-start gap-2 text-[#CBD5E1] print:text-black">
              <span className="text-emerald-400 font-bold">•</span>
              <span>{rec}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
