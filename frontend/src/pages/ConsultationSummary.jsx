import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Loader } from '../components/Loader';
import { getConsultationSummary, getWorkflowProgress } from '../services/workflow.service';
import { getAppointments } from '../services/appointment.service';
import {
  Printer,
  FileCheck,
  User,
  Stethoscope,
  Calendar,
  ClipboardList,
  FileText,
  HeartPulse,
  Pill,
  CalendarCheck,
  ShieldAlert,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Search
} from 'lucide-react';

export const ConsultationSummary = () => {
  const { appointmentId: paramApptId } = useParams();
  const navigate = useNavigate();

  const [appointmentsList, setAppointmentsList] = useState([]);
  const [selectedApptId, setSelectedApptId] = useState(paramApptId || '');
  const [summaryData, setSummaryData] = useState(null);
  const [progressData, setProgressData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Keep route param in sync with selected state
  useEffect(() => {
    if (paramApptId && paramApptId !== selectedApptId) {
      setSelectedApptId(paramApptId);
    }
  }, [paramApptId]);

  // Load available appointments for the dropdown selector
  useEffect(() => {
    const fetchAppts = async () => {
      try {
        const res = await getAppointments({ limit: 100 });
        const list = res.data || [];
        setAppointmentsList(list);
        if (!paramApptId && list.length > 0 && !selectedApptId) {
          setSelectedApptId(list[0].appointment_id);
        }
      } catch (e) {
        console.warn('[ConsultationSummary] Could not load appointments list:', e.message);
      }
    };
    fetchAppts();
  }, [paramApptId]);

  // Fetch summary and progress for the selected appointment
  useEffect(() => {
    if (!selectedApptId) {
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      setLoading(true);
      setErrorMsg(null);
      try {
        const [sumRes, progRes] = await Promise.all([
          getConsultationSummary(selectedApptId),
          getWorkflowProgress(selectedApptId)
        ]);
        setSummaryData(sumRes.data || null);
        setProgressData(progRes.data || null);
      } catch (err) {
        setErrorMsg(err.response?.data?.message || 'Failed to load consultation summary report');
        setSummaryData(null);
        setProgressData(null);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [selectedApptId]);

  const handlePrint = () => {
    window.print();
  };

  const handleSelectAppt = (apptId) => {
    setSelectedApptId(apptId);
    if (apptId) {
      navigate(`/consultation-summary/${apptId}`);
    } else {
      navigate('/consultation-summary');
    }
  };

  const filteredAppointments = appointmentsList.filter(a => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      (a.patient_name && a.patient_name.toLowerCase().includes(q)) ||
      (a.doctor_name && a.doctor_name.toLowerCase().includes(q)) ||
      (a.appointment_date && a.appointment_date.includes(q))
    );
  });

  const { appointment, patient, doctor, assessment, clinical_note, care_plan, prescriptions, follow_ups } = summaryData || {};

  return (
    <div className="space-y-6 print:m-0 print:p-0">
      {/* Header & Controls (Hidden during Browser Print) */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 print:hidden">
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-4 h-4" /> Back
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
              <FileCheck className="w-6 h-6 text-emerald-400" />
              Unified Consultation Summary Report
            </h1>
            <p className="text-sm text-slate-400 mt-0.5">Aggregated clinical record for medical records and PDF print export</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {/* Searchable Appointment Selector */}
          <div className="relative flex-1 sm:w-72">
            <select
              value={selectedApptId}
              onChange={(e) => handleSelectAppt(e.target.value)}
              className="w-full bg-[#0b0f19] border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-blue-500"
            >
              <option value="">-- Select Appointment --</option>
              {filteredAppointments.map(a => (
                <option key={a.appointment_id} value={a.appointment_id}>
                  {a.patient_name || 'Patient'} - {a.appointment_date} ({a.doctor_name || 'Doctor'})
                </option>
              ))}
            </select>
          </div>

          <Button
            onClick={handlePrint}
            variant="primary"
            disabled={!selectedApptId || loading}
            className="flex items-center justify-center gap-2"
          >
            <Printer className="w-4 h-4" /> Print PDF Report
          </Button>
        </div>
      </div>

      {/* Main Content Area */}
      {!selectedApptId ? (
        <Card className="p-12 text-center text-slate-400">
          <FileCheck className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-slate-200 mb-1">No Appointment Selected</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto mb-4">
            Please choose an appointment from the dropdown menu above or navigate directly from a Patient Profile to generate the clinical consultation report.
          </p>
        </Card>
      ) : loading ? (
        <Loader message="Aggregating clinical consultation summary..." />
      ) : errorMsg ? (
        <div className="p-6 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 flex items-center gap-3">
          <ShieldAlert className="w-6 h-6 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      ) : (
        <div className="space-y-6 print:space-y-4">
          {/* Workflow Progress Tracker Bar (Hidden during Print) */}
          {progressData && (
            <Card className="p-5 bg-[#131b2e] border-slate-800 print:hidden">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-400" />
                  <h3 className="font-bold text-slate-200 text-sm">Consultation Workflow Completion</h3>
                </div>
                <span className="text-sm font-extrabold text-emerald-400 font-mono">
                  {progressData.progressPercentage || 0}% Complete
                </span>
              </div>

              {/* Progress Bar Container */}
              <div className="w-full h-2.5 bg-[#0b0f19] rounded-full overflow-hidden mb-4 border border-slate-800">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-emerald-400 transition-all duration-500"
                  style={{ width: `${progressData.progressPercentage || 0}%` }}
                />
              </div>

              {/* Step Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-xs">
                {progressData.steps?.map((step, idx) => (
                  <div
                    key={idx}
                    className={`p-2 rounded-lg border ${
                      step.completed
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 font-semibold'
                        : 'bg-slate-900/60 border-slate-800 text-slate-500'
                    }`}
                  >
                    <div className="flex items-center justify-center gap-1">
                      {step.completed && <CheckCircle2 className="w-3.5 h-3.5" />}
                      <span>{step.name}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Printable Report Sheet */}
          <div className="bg-[#131b2e] print:bg-white print:text-black border border-slate-800 print:border-none rounded-xl p-8 space-y-6">
            {/* Header Title for Print */}
            <div className="border-b border-slate-800 print:border-slate-300 pb-4 flex justify-between items-start">
              <div>
                <div className="font-bold text-xl text-slate-100 print:text-black tracking-wider">
                  MENTAL HEALTH COMMAND CENTER
                </div>
                <div className="text-xs text-slate-400 print:text-slate-600 uppercase font-semibold">
                  Official Clinical Consultation Report
                </div>
              </div>
              <div className="text-right text-xs text-slate-400 print:text-slate-600">
                <div>Date: <span className="font-mono font-bold text-slate-200 print:text-black">{appointment?.date || 'N/A'}</span></div>
                <div>Status: <span className="font-semibold text-emerald-400 print:text-black">{appointment?.consultation_status || 'Pending'}</span></div>
              </div>
            </div>

            {/* Demographics Summary Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4 rounded-lg bg-[#0b0f19] print:bg-slate-100 border border-slate-800 print:border-slate-300">
              {/* Patient */}
              <div>
                <h4 className="text-xs font-bold text-blue-400 print:text-blue-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <User className="w-4 h-4" /> Patient Demographics
                </h4>
                <div className="space-y-1 text-xs text-slate-300 print:text-black">
                  <div className="font-bold text-sm text-slate-100 print:text-black">{patient?.full_name || 'N/A'}</div>
                  <div>Age: {patient?.age !== undefined ? `${patient.age} yrs` : 'N/A'} • Gender: {patient?.gender || 'N/A'}</div>
                  <div>Phone: {patient?.phone_number || 'N/A'}</div>
                  {patient?.email && <div>Email: {patient.email}</div>}
                </div>
              </div>

              {/* Doctor */}
              <div>
                <h4 className="text-xs font-bold text-indigo-400 print:text-indigo-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Stethoscope className="w-4 h-4" /> Attending Physician
                </h4>
                <div className="space-y-1 text-xs text-slate-300 print:text-black">
                  <div className="font-bold text-sm text-slate-100 print:text-black">{doctor?.full_name || 'N/A'}</div>
                  <div>Specialization: {doctor?.specialization || 'General Psychiatry'}</div>
                </div>
              </div>

              {/* Appointment */}
              <div>
                <h4 className="text-xs font-bold text-teal-400 print:text-teal-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" /> Consultation Slot
                </h4>
                <div className="space-y-1 text-xs text-slate-300 print:text-black">
                  <div>Date: <span className="font-mono">{appointment?.date || 'N/A'}</span></div>
                  <div>Time: <span className="font-mono">{appointment?.time || 'N/A'}</span></div>
                  <div>Booking Status: {appointment?.status || 'Scheduled'}</div>
                </div>
              </div>
            </div>

            {/* 1. Assessment */}
            <div className="p-4 rounded-lg bg-[#0b0f19] print:bg-slate-50 border border-slate-800 print:border-slate-300">
              <h4 className="text-xs font-bold text-blue-400 print:text-blue-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <ClipboardList className="w-4 h-4" /> 1. Diagnostic Assessment
              </h4>
              {assessment ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-300 print:text-black">
                  <div><span className="text-slate-500 print:text-slate-600">Diagnosis:</span> <span className="font-bold text-slate-100 print:text-black">{assessment.diagnosis}</span></div>
                  <div><span className="text-slate-500 print:text-slate-600">Severity:</span> <span className="font-bold text-amber-400 print:text-black">{assessment.severity}</span></div>
                  <div><span className="text-slate-500 print:text-slate-600">Assessment Date:</span> <span className="font-mono">{assessment.assessment_date}</span></div>
                  <div className="col-span-3"><span className="text-slate-500 print:text-slate-600">Reported Symptoms:</span> {assessment.symptoms}</div>
                </div>
              ) : (
                <p className="text-xs text-slate-500 italic">No Assessment recorded for this appointment.</p>
              )}
            </div>

            {/* 2. Clinical Notes */}
            <div className="p-4 rounded-lg bg-[#0b0f19] print:bg-slate-50 border border-slate-800 print:border-slate-300">
              <h4 className="text-xs font-bold text-teal-400 print:text-teal-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <FileText className="w-4 h-4" /> 2. Clinical Notes & Observations
              </h4>
              {clinical_note ? (
                <div className="space-y-2 text-xs text-slate-300 print:text-black">
                  <div><span className="text-slate-500 print:text-slate-600 font-semibold">Observations:</span> {clinical_note.observations}</div>
                  <div><span className="text-slate-500 print:text-slate-600 font-semibold">Recommendations:</span> {clinical_note.recommendations}</div>
                  <div><span className="text-slate-500 print:text-slate-600 font-semibold">Summary Notes:</span> {clinical_note.consultation_notes}</div>
                </div>
              ) : (
                <p className="text-xs text-slate-500 italic">No Clinical Notes recorded.</p>
              )}
            </div>

            {/* 3. Care Plan */}
            <div className="p-4 rounded-lg bg-[#0b0f19] print:bg-slate-50 border border-slate-800 print:border-slate-300">
              <h4 className="text-xs font-bold text-rose-400 print:text-rose-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <HeartPulse className="w-4 h-4" /> 3. Treatment & Care Plan ({care_plan?.care_status || 'N/A'})
              </h4>
              {care_plan ? (
                <div className="space-y-2 text-xs text-slate-300 print:text-black">
                  <div><span className="text-slate-500 print:text-slate-600 font-semibold">Treatment Strategy:</span> {care_plan.treatment_plan}</div>
                  <div><span className="text-slate-500 print:text-slate-600 font-semibold">Psychotherapy Regimen:</span> {care_plan.therapy_recommendation}</div>
                  {care_plan.lifestyle_recommendation && (
                    <div><span className="text-slate-500 print:text-slate-600 font-semibold">Lifestyle Advice:</span> {care_plan.lifestyle_recommendation}</div>
                  )}
                </div>
              ) : (
                <p className="text-xs text-slate-500 italic">No Care Plan assigned.</p>
              )}
            </div>

            {/* 4. Prescriptions */}
            <div className="p-4 rounded-lg bg-[#0b0f19] print:bg-slate-50 border border-slate-800 print:border-slate-300">
              <h4 className="text-xs font-bold text-purple-400 print:text-purple-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Pill className="w-4 h-4" /> 4. Prescriptions Issued ({(prescriptions || []).length})
              </h4>
              {prescriptions && prescriptions.length > 0 ? (
                <table className="w-full text-left text-xs text-slate-300 print:text-black border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 print:border-slate-300 font-semibold text-slate-400 print:text-slate-700">
                      <th className="py-2">Medicine</th>
                      <th className="py-2">Dosage</th>
                      <th className="py-2">Frequency</th>
                      <th className="py-2">Duration</th>
                      <th className="py-2">Instructions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 print:divide-slate-200">
                    {prescriptions.map(p => (
                      <tr key={p.prescription_id}>
                        <td className="py-2 font-bold text-purple-300 print:text-black">{p.medicine_name}</td>
                        <td className="py-2 font-mono">{p.dosage}</td>
                        <td className="py-2">{p.frequency}</td>
                        <td className="py-2">{p.duration}</td>
                        <td className="py-2 text-slate-400 print:text-slate-700">{p.instructions || 'N/A'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p className="text-xs text-slate-500 italic">No Prescriptions issued for this appointment.</p>
              )}
            </div>

            {/* 5. Follow-ups */}
            <div className="p-4 rounded-lg bg-[#0b0f19] print:bg-slate-50 border border-slate-800 print:border-slate-300">
              <h4 className="text-xs font-bold text-amber-400 print:text-amber-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <CalendarCheck className="w-4 h-4" /> 5. Follow-Up Schedule ({(follow_ups || []).length})
              </h4>
              {follow_ups && follow_ups.length > 0 ? (
                <div className="space-y-2">
                  {follow_ups.map(f => (
                    <div key={f.followup_id} className="text-xs text-slate-300 print:text-black flex justify-between border-b border-slate-800/60 print:border-slate-200 pb-1">
                      <span>Reason: {f.reason}</span>
                      <span className="font-mono text-slate-400 print:text-black">{f.followup_date} ({f.status})</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-500 italic">No Follow-Ups scheduled for this appointment.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
