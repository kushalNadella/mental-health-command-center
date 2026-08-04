import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Loader } from '../components/Loader';
import { getWorkflowDashboard } from '../services/workflow.service';
import {
  Activity,
  Users,
  Stethoscope,
  Calendar,
  ClipboardList,
  Clock,
  CheckCircle2,
  HeartPulse,
  CalendarCheck,
  Pill,
  ShieldAlert,
  ArrowRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const WorkflowDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setErrorMsg(null);
      try {
        const res = await getWorkflowDashboard();
        setData(res.data);
      } catch (err) {
        setErrorMsg(err.response?.data?.message || 'Failed to load workflow dashboard');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return <Loader message="Aggregating clinical workflow statistics..." />;
  }

  if (errorMsg) {
    return (
      <div className="p-6 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 flex items-center gap-3">
        <ShieldAlert className="w-6 h-6 shrink-0" />
        <span>{errorMsg}</span>
      </div>
    );
  }

  const { metrics, recentActivity } = data || {};

  const cards = [
    { title: 'Total Patients', value: metrics?.totalPatients || 0, icon: Users, color: 'text-blue-400', bg: 'bg-blue-500/10', path: '/patients' },
    { title: 'Total Doctors', value: metrics?.totalDoctors || 0, icon: Stethoscope, color: 'text-indigo-400', bg: 'bg-indigo-500/10', path: '/doctors' },
    { title: 'Total Appointments', value: metrics?.totalAppointments || 0, icon: Calendar, color: 'text-teal-400', bg: 'bg-teal-500/10', path: '/appointments' },
    { title: 'Total Consultations', value: metrics?.totalConsultations || 0, icon: ClipboardList, color: 'text-sky-400', bg: 'bg-sky-500/10', path: '/assessments' },
    { title: 'Pending Consultations', value: metrics?.pendingConsultations || 0, icon: Clock, color: 'text-amber-400', bg: 'bg-amber-500/10', path: '/appointments' },
    { title: 'Completed Consultations', value: metrics?.completedConsultations || 0, icon: CheckCircle2, color: 'text-emerald-400', bg: 'bg-emerald-500/10', path: '/assessments' },
    { title: 'Active Care Plans', value: metrics?.activeCarePlans || 0, icon: HeartPulse, color: 'text-rose-400', bg: 'bg-rose-500/10', path: '/care-plans' },
    { title: 'Today\'s Follow-ups', value: metrics?.todaysFollowUps || 0, icon: CalendarCheck, color: 'text-amber-300', bg: 'bg-amber-500/10', path: '/follow-ups' },
    { title: 'Total Prescriptions', value: metrics?.totalPrescriptions || 0, icon: Pill, color: 'text-purple-400', bg: 'bg-purple-500/10', path: '/prescriptions' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
          <Activity className="w-6 h-6 text-blue-400" />
          Clinical Workflow Command Dashboard
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Aggregated real-time metrics across all clinical consultation, care plan, prescription, and follow-up activities
        </p>
      </div>

      {/* Summary Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <Card
              key={idx}
              className="p-5 cursor-pointer hover:border-slate-700 transition-all duration-200"
              onClick={() => navigate(card.path)}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">{card.title}</p>
                  <h3 className="text-3xl font-extrabold text-slate-100 mt-2">{card.value}</h3>
                </div>
                <div className={`p-3 rounded-xl ${card.bg}`}>
                  <Icon className={`w-6 h-6 ${card.color}`} />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Recent Activity Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Latest Appointments */}
        <Card className="p-5">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
            <h3 className="font-bold text-slate-200 text-sm flex items-center gap-2">
              <Calendar className="w-4 h-4 text-teal-400" />
              Latest Clinical Appointments
            </h3>
            <button onClick={() => navigate('/appointments')} className="text-xs text-blue-400 hover:underline flex items-center gap-1">
              View All <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          <div className="space-y-3">
            {recentActivity?.latestAppointments?.length === 0 ? (
              <p className="text-xs text-slate-500">No recent appointments recorded.</p>
            ) : (
              recentActivity?.latestAppointments?.map(a => (
                <div key={a.appointment_id} className="p-3 rounded-lg bg-[#0b0f19] border border-slate-800/80 flex items-center justify-between">
                  <div>
                    <div className="font-medium text-xs text-slate-200">{a.patient_name}</div>
                    <div className="text-[11px] text-slate-400">{a.doctor_name} • {a.appointment_date}</div>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
                    {a.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </Card>

        {/* Latest Assessments */}
        <Card className="p-5">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
            <h3 className="font-bold text-slate-200 text-sm flex items-center gap-2">
              <ClipboardList className="w-4 h-4 text-blue-400" />
              Latest Diagnostic Assessments
            </h3>
            <button onClick={() => navigate('/assessments')} className="text-xs text-blue-400 hover:underline flex items-center gap-1">
              View All <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          <div className="space-y-3">
            {recentActivity?.latestAssessments?.length === 0 ? (
              <p className="text-xs text-slate-500">No recent assessments recorded.</p>
            ) : (
              recentActivity?.latestAssessments?.map(ass => (
                <div key={ass.assessment_id} className="p-3 rounded-lg bg-[#0b0f19] border border-slate-800/80 flex items-center justify-between">
                  <div>
                    <div className="font-medium text-xs text-slate-200">{ass.patient_name} — <span className="text-slate-400">{ass.diagnosis}</span></div>
                    <div className="text-[11px] text-slate-400">{ass.doctor_name}</div>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                    ass.severity === 'Severe' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                  }`}>
                    {ass.severity}
                  </span>
                </div>
              ))
            )}
          </div>
        </Card>

        {/* Latest Clinical Notes */}
        <Card className="p-5">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
            <h3 className="font-bold text-slate-200 text-sm flex items-center gap-2">
              <Activity className="w-4 h-4 text-teal-400" />
              Latest Clinical Notes
            </h3>
            <button onClick={() => navigate('/clinical-notes')} className="text-xs text-blue-400 hover:underline flex items-center gap-1">
              View All <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          <div className="space-y-3">
            {recentActivity?.latestClinicalNotes?.length === 0 ? (
              <p className="text-xs text-slate-500">No recent clinical notes recorded.</p>
            ) : (
              recentActivity?.latestClinicalNotes?.map(n => (
                <div key={n.note_id} className="p-3 rounded-lg bg-[#0b0f19] border border-slate-800/80">
                  <div className="font-medium text-xs text-slate-200">{n.patient_name} — <span className="text-slate-400">{n.doctor_name}</span></div>
                  <div className="text-[11px] text-slate-400 truncate mt-1">{n.consultation_notes}</div>
                </div>
              ))
            )}
          </div>
        </Card>

        {/* Latest Prescriptions */}
        <Card className="p-5">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
            <h3 className="font-bold text-slate-200 text-sm flex items-center gap-2">
              <Pill className="w-4 h-4 text-purple-400" />
              Latest Prescriptions Issued
            </h3>
            <button onClick={() => navigate('/prescriptions')} className="text-xs text-blue-400 hover:underline flex items-center gap-1">
              View All <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          <div className="space-y-3">
            {recentActivity?.latestPrescriptions?.length === 0 ? (
              <p className="text-xs text-slate-500">No recent prescriptions issued.</p>
            ) : (
              recentActivity?.latestPrescriptions?.map(p => (
                <div key={p.prescription_id} className="p-3 rounded-lg bg-[#0b0f19] border border-slate-800/80 flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-xs text-purple-300">{p.medicine_name} ({p.dosage})</div>
                    <div className="text-[11px] text-slate-400">Patient: {p.patient_name} • {p.frequency}</div>
                  </div>
                  <span className="text-[11px] text-slate-400 font-mono">{p.duration}</span>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};
