import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Loader } from '../components/Loader';
import { predictNoShow } from '../services/prediction.service';
import {
  Zap,
  Sparkles,
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Cpu,
  ArrowRight,
  RefreshCw,
  Lightbulb,
  Check
} from 'lucide-react';

export const PredictNoShow = () => {
  const [formData, setFormData] = useState({
    patient_name: 'Robert Chen',
    age: 47,
    gender: 'Female',
    city_type: 'Suburban',
    distance_km: 16.5,
    travel_time_min: 77.3,
    appointment_day: 'Sat',
    appointment_time_slot: 'Evening',
    department: 'Pediatrics',
    waiting_days: 8,
    previous_appointments: 2,
    previous_no_shows: 1,
    diabetes: 0,
    hypertension: 0,
    chronic_disease: 0,
    sms_reminder: 1,
    email_reminder: 0,
    num_reminders: 1,
    employment_status: 'Employed',
    education_level: 'Secondary',
    insurance_status: 'Insured',
    rainy_day: 1,
    public_holiday: 0
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await predictNoShow(formData);
      setResult(res.data);
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Prediction failed');
    } finally {
      setLoading(false);
    }
  };

  const getRiskBadge = (level) => {
    switch (level) {
      case 'High Risk':
        return <span className="px-3 py-1 rounded-full text-xs font-bold bg-red-500/10 text-red-400 border border-red-500/30 flex items-center gap-1.5"><AlertTriangle className="w-4 h-4" /> High Risk</span>;
      case 'Medium Risk':
        return <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30 flex items-center gap-1.5"><Clock className="w-4 h-4" /> Medium Risk</span>;
      default:
        return <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4" /> Low Risk</span>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
          <Zap className="w-6 h-6 text-blue-400" />
          Appointment No-Show Risk Prediction
        </h1>
        <p className="text-sm text-slate-400 mt-1">Execute Random Forest ML prediction to forecast appointment no-show probability and generate Gemini AI operational recommendations</p>
      </div>

      {errorMsg && (
        <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Form Column */}
        <div className="lg:col-span-6 space-y-4">
          <Card className="p-6 bg-[#131b2e] border-slate-800">
            <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
              Appointment & Patient Operational Attributes
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Patient Name"
                value={formData.patient_name}
                onChange={(e) => setFormData({ ...formData, patient_name: e.target.value })}
                required
              />

              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="Patient Age"
                  type="number"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: Number(e.target.value) })}
                  required
                />

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-slate-300 uppercase tracking-wider">Gender</label>
                  <select
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                    className="w-full bg-[#0b0f19] border border-slate-800 rounded-lg px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                  >
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="Distance to Hospital (km)"
                  type="number"
                  step="0.1"
                  value={formData.distance_km}
                  onChange={(e) => setFormData({ ...formData, distance_km: Number(e.target.value) })}
                  required
                />

                <Input
                  label="Travel Time (minutes)"
                  type="number"
                  step="0.1"
                  value={formData.travel_time_min}
                  onChange={(e) => setFormData({ ...formData, travel_time_min: Number(e.target.value) })}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="Waiting Lead Days"
                  type="number"
                  value={formData.waiting_days}
                  onChange={(e) => setFormData({ ...formData, waiting_days: Number(e.target.value) })}
                  required
                />

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-slate-300 uppercase tracking-wider">Department</label>
                  <select
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    className="w-full bg-[#0b0f19] border border-slate-800 rounded-lg px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                  >
                    <option value="Psychiatry">Psychiatry</option>
                    <option value="Pediatrics">Pediatrics</option>
                    <option value="Cardiology">Cardiology</option>
                    <option value="Orthopedics">Orthopedics</option>
                    <option value="General Medicine">General Medicine</option>
                    <option value="Dermatology">Dermatology</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="Previous Appointments"
                  type="number"
                  value={formData.previous_appointments}
                  onChange={(e) => setFormData({ ...formData, previous_appointments: Number(e.target.value) })}
                />

                <Input
                  label="Previous Missed No-Shows"
                  type="number"
                  value={formData.previous_no_shows}
                  onChange={(e) => setFormData({ ...formData, previous_no_shows: Number(e.target.value) })}
                />
              </div>

              {/* Checkbox Flags */}
              <div className="grid grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.sms_reminder === 1}
                    onChange={(e) => setFormData({ ...formData, sms_reminder: e.target.checked ? 1 : 0 })}
                    className="rounded bg-[#0b0f19] border-slate-800 text-blue-500 focus:ring-0"
                  />
                  <span>SMS Reminder Sent</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.rainy_day === 1}
                    onChange={(e) => setFormData({ ...formData, rainy_day: e.target.checked ? 1 : 0 })}
                    className="rounded bg-[#0b0f19] border-slate-800 text-blue-500 focus:ring-0"
                  />
                  <span>Rainy Weather Forecast</span>
                </label>
              </div>

              <Button
                type="submit"
                variant="primary"
                isLoading={loading}
                className="w-full py-3 mt-4 flex items-center justify-center gap-2"
              >
                <Zap className="w-4 h-4" /> Run Random Forest Prediction
              </Button>
            </form>
          </Card>
        </div>

        {/* Prediction Results & Gemini AI Output Column */}
        <div className="lg:col-span-6 space-y-4">
          {loading ? (
            <Loader message="Running Random Forest inference and synthesizing Gemini AI operational recommendations..." />
          ) : !result ? (
            <Card className="p-12 text-center text-slate-400">
              <Zap className="w-12 h-12 text-slate-600 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-slate-200 mb-1">Awaiting Prediction</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Fill in patient operational attributes on the left and click 'Run Random Forest Prediction' to view risk scores and Gemini AI recommendations.
              </p>
            </Card>
          ) : (
            <div className="space-y-4">
              {/* Prediction Result Card */}
              <Card className="p-6 bg-[#131b2e] border-slate-800 relative overflow-hidden">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                  <div>
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Prediction Outcome</span>
                    <h2 className="text-2xl font-extrabold text-slate-100 mt-0.5">{result.patient_name}</h2>
                  </div>
                  {getRiskBadge(result.risk_level)}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs mb-4">
                  <div className="p-3 rounded-lg bg-[#0b0f19] border border-slate-800">
                    <div className="text-slate-500 font-semibold">Prediction</div>
                    <div className={`text-base font-bold mt-0.5 ${result.prediction === 'No Show' ? 'text-rose-400' : 'text-emerald-400'}`}>
                      {result.prediction}
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-[#0b0f19] border border-slate-800">
                    <div className="text-slate-500 font-semibold">No-Show Prob.</div>
                    <div className="text-base font-bold text-blue-400 mt-0.5 font-mono">
                      {(result.no_show_probability * 100).toFixed(1)}%
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-[#0b0f19] border border-slate-800">
                    <div className="text-slate-500 font-semibold">Confidence</div>
                    <div className="text-base font-bold text-purple-400 mt-0.5 font-mono">
                      {result.confidence}
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-[#0b0f19] border border-slate-800">
                    <div className="text-slate-500 font-semibold">Model</div>
                    <div className="text-[11px] font-semibold text-slate-300 mt-1">Random Forest</div>
                  </div>
                </div>

                {/* Probability Bar */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-slate-400">
                    <span>No-Show Risk Probability Bar</span>
                    <span className="font-mono text-slate-200">{(result.no_show_probability * 100).toFixed(1)}%</span>
                  </div>
                  <div className="w-full h-3 bg-[#0b0f19] rounded-full overflow-hidden border border-slate-800">
                    <div
                      className={`h-full transition-all duration-500 ${
                        result.no_show_probability >= 0.65 ? 'bg-gradient-to-r from-amber-500 to-red-500' : 'bg-gradient-to-r from-blue-500 to-emerald-400'
                      }`}
                      style={{ width: `${Math.min(100, result.no_show_probability * 100)}%` }}
                    />
                  </div>
                </div>

                <div className="mt-3 text-[10px] text-slate-500 flex justify-between">
                  <span>Timestamp: {new Date(result.created_at).toLocaleString()}</span>
                  <span>Algorithm: {result.algorithm}</span>
                </div>
              </Card>

              {/* Gemini AI Operational Recommendations Card */}
              {result.gemini_analysis && (
                <Card className="p-6 bg-gradient-to-b from-[#131b2e] to-[#0b0f19] border-purple-500/30">
                  <div className="flex items-center gap-2 border-b border-slate-800 pb-3 mb-4">
                    <Sparkles className="w-5 h-5 text-purple-400" />
                    <h3 className="font-bold text-slate-100 text-sm">
                      Gemini AI Operational Guidance & Contributing Factors
                    </h3>
                  </div>

                  <div className="space-y-4 text-xs text-slate-300">
                    {/* Explanation */}
                    <div>
                      <h4 className="font-semibold text-slate-400 uppercase tracking-wider mb-1">Prediction Explanation</h4>
                      <p className="p-3 rounded-lg bg-[#0b0f19] border border-slate-800 text-slate-200 leading-relaxed">
                        {result.gemini_analysis.explanation}
                      </p>
                    </div>

                    {/* Contributing Factors */}
                    <div>
                      <h4 className="font-semibold text-slate-400 uppercase tracking-wider mb-1">Important Contributing Factors</h4>
                      <ul className="space-y-1.5 pl-1">
                        {result.gemini_analysis.contributing_factors?.map((factor, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-purple-400 shrink-0 mt-1.5" />
                            <span>{factor}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Operational Recommendation */}
                    <div>
                      <h4 className="font-semibold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                        <Lightbulb className="w-4 h-4 text-amber-400" /> Operational Recommendation
                      </h4>
                      <p className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-200 leading-relaxed font-medium">
                        {result.gemini_analysis.operational_recommendation}
                      </p>
                    </div>

                    {/* Suggested Preventive Actions */}
                    <div>
                      <h4 className="font-semibold text-slate-400 uppercase tracking-wider mb-1">Suggested Preventive Actions</h4>
                      <div className="space-y-1.5">
                        {result.gemini_analysis.suggested_preventive_actions?.map((action, idx) => (
                          <div key={idx} className="p-2.5 rounded bg-[#0b0f19] border border-slate-800 flex items-start gap-2 text-slate-200">
                            <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{action}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
