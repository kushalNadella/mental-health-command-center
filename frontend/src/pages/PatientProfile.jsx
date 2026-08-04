import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Loader } from '../components/Loader';
import { getPatientProfile } from '../services/workflow.service';
import { getPatients } from '../services/patient.service';
import {
  User,
  Phone,
  Mail,
  MapPin,
  ShieldAlert,
  ChevronDown,
  ChevronUp,
  FileText,
  ClipboardList,
  HeartPulse,
  Pill,
  CalendarCheck,
  ExternalLink
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const PatientProfile = () => {
  const [patientsList, setPatientsList] = useState([]);
  const [selectedPatientId, setSelectedPatientId] = useState('');
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);
  const [expandedAppts, setExpandedAppts] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const res = await getPatients({ limit: 100 });
        const list = res.data || [];
        setPatientsList(list);
        if (list.length > 0) {
          setSelectedPatientId(list[0].patient_id);
        }
      } catch (e) {
        setErrorMsg('Failed to load patients dropdown list');
      }
    };
    fetchPatients();
  }, []);

  useEffect(() => {
    if (!selectedPatientId) return;

    const fetchProfile = async () => {
      setLoading(true);
      setErrorMsg(null);
      try {
        const res = await getPatientProfile(selectedPatientId);
        setProfileData(res.data);
        // Expand first appointment by default
        if (res.data?.appointmentHistory?.length > 0) {
          setExpandedAppts({ [res.data.appointmentHistory[0].appointment_id]: true });
        }
      } catch (err) {
        setErrorMsg(err.response?.data?.message || 'Failed to load patient workflow profile');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [selectedPatientId]);

  const toggleApptExpand = (id) => {
    setExpandedAppts(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const { patient, appointmentHistory } = profileData || {};

  return (
    <div className="space-y-6">
      {/* Header & Patient Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <User className="w-6 h-6 text-blue-400" />
            Patient Clinical Profile
          </h1>
          <p className="text-sm text-slate-400 mt-1">Aggregated treatment history and consultation records for a patient</p>
        </div>

        <div className="w-full sm:w-72">
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">Select Patient</label>
          <select
            value={selectedPatientId}
            onChange={(e) => setSelectedPatientId(e.target.value)}
            className="w-full bg-[#0b0f19] border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
          >
            {patientsList.map(p => (
              <option key={p.patient_id} value={p.patient_id}>
                {p.full_name} ({p.phone_number})
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <Loader message="Fetching comprehensive patient consultation profile..." />
      ) : errorMsg ? (
        <div className="p-6 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 flex items-center gap-3">
          <ShieldAlert className="w-6 h-6 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      ) : (
        <>
          {/* Patient Information Card */}
          {patient && (
            <Card className="p-6 bg-[#131b2e] border-slate-800">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 mb-4 border-b border-slate-800">
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="text-xl font-bold text-slate-100">{patient.full_name}</h2>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
                      {patient.gender} • {patient.age} yrs
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">Emergency Contact: <span className="text-slate-200 font-medium">{patient.emergency_contact}</span></p>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => navigate(`/patient-timeline?patientId=${patient.patient_id}`)}
                    className="flex items-center gap-1.5"
                  >
                    View Timeline
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-slate-500" />
                  <span>{patient.phone_number}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-slate-500" />
                  <span>{patient.email || 'N/A'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-slate-500" />
                  <span>{patient.address || 'N/A'}</span>
                </div>
              </div>
            </Card>
          )}

          {/* Appointment & Consultation History Accordion */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-200 flex items-center justify-between">
              <span>Appointment & Consultation History ({appointmentHistory?.length || 0})</span>
            </h3>

            {appointmentHistory?.length === 0 ? (
              <Card className="p-8 text-center text-slate-400">
                No appointment history found for this patient.
              </Card>
            ) : (
              appointmentHistory.map((appt) => {
                const isExpanded = expandedAppts[appt.appointment_id];

                return (
                  <Card key={appt.appointment_id} className="p-0 overflow-hidden border-slate-800">
                    {/* Header bar */}
                    <div
                      onClick={() => toggleApptExpand(appt.appointment_id)}
                      className="p-4 bg-[#0b0f19] hover:bg-slate-800/50 cursor-pointer flex items-center justify-between transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div>
                          <div className="font-semibold text-slate-100 text-sm">{appt.doctor_name} ({appt.doctor_specialization})</div>
                          <div className="text-xs text-slate-400 mt-0.5">
                            Date: <span className="font-mono text-slate-200">{appt.appointment_date}</span> at <span className="font-mono text-slate-200">{appt.appointment_time}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="px-2.5 py-1 rounded text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          {appt.consultation_status || 'Pending'}
                        </span>
                        {isExpanded ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                      </div>
                    </div>

                    {/* Expandable Body */}
                    {isExpanded && (
                      <div className="p-5 space-y-6 border-t border-slate-800/80 bg-[#131b2e]">
                        {/* Assessment Section */}
                        {appt.assessment ? (
                          <div className="p-4 rounded-lg bg-[#0b0f19] border border-slate-800">
                            <h4 className="text-xs font-bold text-blue-400 uppercase tracking-wider flex items-center gap-2 mb-2">
                              <ClipboardList className="w-4 h-4" /> Diagnostic Assessment
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                              <div><span className="text-slate-500">Diagnosis:</span> <span className="font-semibold text-slate-200">{appt.assessment.diagnosis}</span></div>
                              <div><span className="text-slate-500">Severity:</span> <span className="font-semibold text-amber-400">{appt.assessment.severity}</span></div>
                              <div className="col-span-2 mt-1"><span className="text-slate-500">Symptoms:</span> <span className="text-slate-300">{appt.assessment.symptoms}</span></div>
                            </div>
                          </div>
                        ) : (
                          <div className="text-xs text-slate-500 italic">No Assessment completed for this appointment.</div>
                        )}

                        {/* Clinical Notes Section */}
                        {appt.clinical_note ? (
                          <div className="p-4 rounded-lg bg-[#0b0f19] border border-slate-800">
                            <h4 className="text-xs font-bold text-teal-400 uppercase tracking-wider flex items-center gap-2 mb-2">
                              <FileText className="w-4 h-4" /> Clinical Notes
                            </h4>
                            <div className="space-y-1.5 text-xs text-slate-300">
                              <div><span className="text-slate-500 font-medium">Observations:</span> {appt.clinical_note.observations}</div>
                              <div><span className="text-slate-500 font-medium">Recommendations:</span> {appt.clinical_note.recommendations}</div>
                              <div><span className="text-slate-500 font-medium">Summary Notes:</span> {appt.clinical_note.consultation_notes}</div>
                            </div>
                          </div>
                        ) : (
                          <div className="text-xs text-slate-500 italic">No Clinical Notes recorded.</div>
                        )}

                        {/* Care Plan Section */}
                        {appt.care_plan ? (
                          <div className="p-4 rounded-lg bg-[#0b0f19] border border-slate-800">
                            <h4 className="text-xs font-bold text-rose-400 uppercase tracking-wider flex items-center gap-2 mb-2">
                              <HeartPulse className="w-4 h-4" /> Care Plan ({appt.care_plan.care_status})
                            </h4>
                            <div className="space-y-1.5 text-xs text-slate-300">
                              <div><span className="text-slate-500 font-medium">Treatment Plan:</span> {appt.care_plan.treatment_plan}</div>
                              <div><span className="text-slate-500 font-medium">Therapy Recommendation:</span> {appt.care_plan.therapy_recommendation}</div>
                              {appt.care_plan.lifestyle_recommendation && (
                                <div><span className="text-slate-500 font-medium">Lifestyle Advice:</span> {appt.care_plan.lifestyle_recommendation}</div>
                              )}
                            </div>
                          </div>
                        ) : (
                          <div className="text-xs text-slate-500 italic">No Care Plan assigned.</div>
                        )}

                        {/* Prescriptions Section */}
                        {appt.prescriptions && appt.prescriptions.length > 0 && (
                          <div className="p-4 rounded-lg bg-[#0b0f19] border border-slate-800">
                            <h4 className="text-xs font-bold text-purple-400 uppercase tracking-wider flex items-center gap-2 mb-2">
                              <Pill className="w-4 h-4" /> Prescriptions ({appt.prescriptions.length})
                            </h4>
                            <div className="space-y-2">
                              {appt.prescriptions.map(rx => (
                                <div key={rx.prescription_id} className="text-xs text-slate-300 flex items-center justify-between border-b border-slate-800/60 pb-1.5">
                                  <div>
                                    <span className="font-semibold text-purple-300">{rx.medicine_name}</span> ({rx.dosage}) — <span className="text-slate-400">{rx.frequency}</span>
                                  </div>
                                  <span className="font-mono text-[11px] text-slate-400">{rx.duration}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Follow-ups Section */}
                        {appt.follow_ups && appt.follow_ups.length > 0 && (
                          <div className="p-4 rounded-lg bg-[#0b0f19] border border-slate-800">
                            <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2 mb-2">
                              <CalendarCheck className="w-4 h-4" /> Scheduled Follow-Ups
                            </h4>
                            <div className="space-y-2">
                              {appt.follow_ups.map(fu => (
                                <div key={fu.followup_id} className="text-xs text-slate-300 flex items-center justify-between">
                                  <span>Reason: {fu.reason}</span>
                                  <span className="font-mono text-slate-400">{fu.followup_date} ({fu.status})</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Summary Page Link */}
                        <div className="pt-2 flex justify-end">
                          <Button
                            size="sm"
                            variant="primary"
                            onClick={() => navigate(`/consultation-summary/${appt.appointment_id}`)}
                            className="flex items-center gap-1.5"
                          >
                            <ExternalLink className="w-4 h-4" />
                            Full Consultation Report
                          </Button>
                        </div>
                      </div>
                    )}
                  </Card>
                );
              })
            )}
          </div>
        </>
      )}
    </div>
  );
};
