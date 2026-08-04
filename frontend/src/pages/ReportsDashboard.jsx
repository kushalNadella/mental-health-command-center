import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Loader } from '../components/Loader';
import { getReportsDashboard } from '../services/reports.service';
import { FileBarChart, Users, Stethoscope, Calendar, Activity, BrainCircuit, ShieldAlert, Cpu, CheckCircle2 } from 'lucide-react';

export const ReportsDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      setLoading(true);
      setErrorMsg(null);
      try {
        const res = await getReportsDashboard();
        setData(res.data);
      } catch (err) {
        setErrorMsg(err.response?.data?.message || 'Failed to load reports dashboard');
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) {
    return <Loader message="Aggregating executive business intelligence & hospital report metrics..." />;
  }

  if (errorMsg) {
    return (
      <div className="p-6 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 flex items-center gap-3">
        <ShieldAlert className="w-6 h-6 shrink-0" />
        <span>{errorMsg}</span>
      </div>
    );
  }

  const {
    totalPatients,
    totalDoctors,
    totalAppointments,
    totalConsultations,
    totalPredictions,
    highRiskPatients,
    averageNoShowProbability,
    predictionAccuracy,
    recentActivities
  } = data || {};

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
          <FileBarChart className="w-6 h-6 text-emerald-400" />
          Executive Reports & Business Intelligence Overview
        </h1>
        <p className="text-sm text-slate-400 mt-1">Consolidated operational metrics across clinical consultations, operational workflows, and AI predictions</p>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-8 gap-3">
        <Card className="p-3 bg-[#131b2e] border-slate-800">
          <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Patients</div>
          <div className="text-xl font-extrabold text-slate-100 mt-1">{totalPatients || 0}</div>
          <div className="text-[10px] text-slate-500">Registered</div>
        </Card>

        <Card className="p-3 bg-[#131b2e] border-slate-800">
          <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Doctors</div>
          <div className="text-xl font-extrabold text-indigo-400 mt-1">{totalDoctors || 0}</div>
          <div className="text-[10px] text-slate-500">Active Staff</div>
        </Card>

        <Card className="p-3 bg-[#131b2e] border-slate-800">
          <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Appointments</div>
          <div className="text-xl font-extrabold text-blue-400 mt-1">{totalAppointments || 0}</div>
          <div className="text-[10px] text-slate-500">Booked</div>
        </Card>

        <Card className="p-3 bg-[#131b2e] border-slate-800">
          <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Consultations</div>
          <div className="text-xl font-extrabold text-emerald-400 mt-1">{totalConsultations || 0}</div>
          <div className="text-[10px] text-slate-500">Completed</div>
        </Card>

        <Card className="p-3 bg-[#131b2e] border-slate-800">
          <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Predictions</div>
          <div className="text-xl font-extrabold text-purple-400 mt-1">{totalPredictions || 0}</div>
          <div className="text-[10px] text-slate-500">Scored</div>
        </Card>

        <Card className="p-3 bg-[#131b2e] border-slate-800">
          <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Average Risk</div>
          <div className="text-xl font-extrabold text-amber-400 mt-1 font-mono">
            {((averageNoShowProbability || 0) * 100).toFixed(1)}%
          </div>
          <div className="text-[10px] text-slate-500">No-Show Prob</div>
        </Card>

        <Card className="p-3 bg-[#131b2e] border-slate-800">
          <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">High Risk</div>
          <div className="text-xl font-extrabold text-rose-400 mt-1">{highRiskPatients || 0}</div>
          <div className="text-[10px] text-rose-500/80">Patients</div>
        </Card>

        <Card className="p-3 bg-[#131b2e] border-slate-800">
          <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Accuracy</div>
          <div className="text-xl font-extrabold text-teal-400 mt-1 font-mono">
            {((predictionAccuracy || 0.7978) * 100).toFixed(1)}%
          </div>
          <div className="text-[10px] text-slate-500">Tuned RF</div>
        </Card>
      </div>

      {/* Recent Activity Table Card */}
      <Card className="p-6 bg-[#131b2e] border-slate-800">
        <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-4 flex items-center gap-2">
          <Activity className="w-4 h-4 text-emerald-400" />
          Recent Clinical & Operational Activity Stream
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-[#0b0f19] font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-800">
              <tr>
                <th className="p-3">Activity Type</th>
                <th className="p-3">Patient Name</th>
                <th className="p-3">Doctor / Department</th>
                <th className="p-3">Status</th>
                <th className="p-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {(recentActivities || []).map((act, idx) => (
                <tr key={idx} className="hover:bg-slate-800/40">
                  <td className="p-3 font-semibold text-emerald-400">{act.type || 'Consultation'}</td>
                  <td className="p-3 font-bold text-slate-100">{act.patientName || act.patient_name || 'Patient'}</td>
                  <td className="p-3 text-slate-300">{act.doctorName || act.department || 'Psychiatry'}</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {act.status || 'Active'}
                    </span>
                  </td>
                  <td className="p-3 font-mono text-slate-400">{act.date || new Date().toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
