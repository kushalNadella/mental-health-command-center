import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Loader } from '../components/Loader';
import { getPatientTimeline } from '../services/workflow.service';
import { getPatients } from '../services/patient.service';
import {
  GitCommit,
  User,
  Calendar,
  ClipboardList,
  FileText,
  HeartPulse,
  Pill,
  CalendarCheck,
  ShieldAlert,
  ChevronDown,
  ChevronUp,
  Filter
} from 'lucide-react';
import { useSearchParams } from 'react-router-dom';

export const PatientTimeline = () => {
  const [searchParams] = useSearchParams();
  const initialPatientId = searchParams.get('patientId') || '';

  const [patientsList, setPatientsList] = useState([]);
  const [selectedPatientId, setSelectedPatientId] = useState(initialPatientId);
  const [timelineData, setTimelineData] = useState(null);
  const [filterType, setFilterType] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);
  const [expandedEvents, setExpandedEvents] = useState({});

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const res = await getPatients({ limit: 100 });
        const list = res.data || [];
        setPatientsList(list);
        if (!selectedPatientId && list.length > 0) {
          setSelectedPatientId(list[0].patient_id);
        }
      } catch (e) {
        setErrorMsg('Failed to load patients dropdown list');
      }
    };
    fetchPatients();
  }, [selectedPatientId]);

  useEffect(() => {
    if (!selectedPatientId) return;

    const fetchTimeline = async () => {
      setLoading(true);
      setErrorMsg(null);
      try {
        const res = await getPatientTimeline(selectedPatientId);
        setTimelineData(res.data);
      } catch (err) {
        setErrorMsg(err.response?.data?.message || 'Failed to load patient timeline');
      } finally {
        setLoading(false);
      }
    };
    fetchTimeline();
  }, [selectedPatientId]);

  const toggleEventExpand = (id) => {
    setExpandedEvents(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const { patient, timeline } = timelineData || {};

  const filteredTimeline = (timeline || []).filter(e => {
    if (filterType === 'ALL') return true;
    return e.type === filterType;
  });

  const getEventIcon = (type) => {
    switch (type) {
      case 'APPOINTMENT': return <Calendar className="w-4 h-4 text-teal-400" />;
      case 'ASSESSMENT': return <ClipboardList className="w-4 h-4 text-blue-400" />;
      case 'CLINICAL_NOTE': return <FileText className="w-4 h-4 text-emerald-400" />;
      case 'CARE_PLAN': return <HeartPulse className="w-4 h-4 text-rose-400" />;
      case 'PRESCRIPTION': return <Pill className="w-4 h-4 text-purple-400" />;
      case 'FOLLOW_UP': return <CalendarCheck className="w-4 h-4 text-amber-400" />;
      default: return <GitCommit className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <GitCommit className="w-6 h-6 text-blue-400" />
            Chronological Patient Timeline
          </h1>
          <p className="text-sm text-slate-400 mt-1">Visual longitudinal map of all consultation events and treatment milestones</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          {/* Patient Selector */}
          <div className="w-full sm:w-64">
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

          {/* Type Filter */}
          <div className="w-full sm:w-48">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">Filter Event Type</label>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full bg-[#0b0f19] border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
            >
              <option value="ALL">All Event Types</option>
              <option value="APPOINTMENT">Appointments</option>
              <option value="ASSESSMENT">Assessments</option>
              <option value="CLINICAL_NOTE">Clinical Notes</option>
              <option value="CARE_PLAN">Care Plans</option>
              <option value="PRESCRIPTION">Prescriptions</option>
              <option value="FOLLOW_UP">Follow-Ups</option>
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <Loader message="Constructing chronological patient timeline..." />
      ) : errorMsg ? (
        <div className="p-6 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 flex items-center gap-3">
          <ShieldAlert className="w-6 h-6 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      ) : (
        <>
          {/* Patient Badge */}
          {patient && (
            <div className="p-4 rounded-xl bg-[#131b2e] border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-blue-400" />
                <div>
                  <span className="font-bold text-slate-100 text-sm">{patient.full_name}</span>
                  <span className="text-xs text-slate-400 ml-2">({patient.gender}, {patient.age} years)</span>
                </div>
              </div>
              <span className="text-xs font-mono text-slate-400">{filteredTimeline.length} events logged</span>
            </div>
          )}

          {/* Timeline Visual Container */}
          {filteredTimeline.length === 0 ? (
            <Card className="p-8 text-center text-slate-400">
              No timeline events recorded for this selection.
            </Card>
          ) : (
            <div className="relative pl-6 border-l-2 border-slate-800 space-y-6 my-4">
              {filteredTimeline.map((evt) => {
                const isExpanded = expandedEvents[evt.event_id];

                return (
                  <div key={evt.event_id} className="relative group">
                    {/* Timeline Dot Icon */}
                    <div className="absolute -left-[35px] top-1.5 w-7 h-7 rounded-full bg-[#0b0f19] border-2 border-slate-700 flex items-center justify-center shadow-md">
                      {getEventIcon(evt.type)}
                    </div>

                    {/* Timeline Event Card */}
                    <Card className="p-4 bg-[#131b2e] border-slate-800 hover:border-slate-700 transition-all">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/60 pb-2 mb-2">
                        <div>
                          <h4 className="font-bold text-slate-100 text-sm flex items-center gap-2">
                            {evt.title}
                          </h4>
                          <div className="text-xs text-slate-400 mt-0.5">
                            Attending: <span className="text-slate-200">{evt.doctor_name}</span> ({evt.doctor_specialization})
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="text-right font-mono text-xs text-slate-400">
                            <div>{evt.date}</div>
                            <div>{evt.time}</div>
                          </div>
                          <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-800 text-slate-300 border border-slate-700">
                            {evt.status}
                          </span>
                        </div>
                      </div>

                      {/* Event Summary */}
                      <p className="text-xs text-slate-300">{evt.summary}</p>

                      {/* Expand Button & Panel */}
                      {evt.details && (
                        <div className="mt-3">
                          <button
                            onClick={() => toggleEventExpand(evt.event_id)}
                            className="text-[11px] text-blue-400 hover:underline flex items-center gap-1"
                          >
                            {isExpanded ? 'Hide Event Details' : 'View Full Details'}
                            {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                          </button>

                          {isExpanded && (
                            <div className="mt-3 p-3 rounded bg-[#0b0f19] border border-slate-800 text-xs text-slate-300 space-y-1">
                              {Object.entries(evt.details).map(([key, val]) => (
                                <div key={key} className="flex justify-between">
                                  <span className="text-slate-500 capitalize">{key.replace('_', ' ')}:</span>
                                  <span className="font-mono text-slate-200">{typeof val === 'object' ? JSON.stringify(val) : String(val)}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </Card>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
};
